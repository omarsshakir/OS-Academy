/**
 * PostCSS plugin: scope a standalone site's stylesheet to one wrapper element.
 *
 * AIGoPath and KurdishPath were separate websites. Their CSS assumes it owns
 * the page: palettes live on `:root`, the page background lives on `body`, the
 * light theme is `[data-theme="light"]` on <html>, and components use generic
 * names (`.btn`, `.card`, `.page`). Dropped into one application unchanged,
 * those rules would restyle every other platform.
 *
 * For each matching file this plugin rewrites every selector so it only
 * applies inside the platform's wrapper (e.g. `.ap-scope`):
 *
 *   :root                          ->  .ap-scope
 *   [data-theme="light"]           ->  html[data-theme="light"] .ap-scope
 *   [data-theme="light"] body      ->  html[data-theme="light"] .ap-scope
 *   [data-theme="light"] .card     ->  html[data-theme="light"] .ap-scope .card
 *   :root[data-theme=dark][data-section=x] -> html[data-theme=dark] .ku-scope[data-section=x]
 *   html.theme-transitioning *     ->  html.theme-transitioning .ap-scope *
 *   body                           ->  .ap-scope
 *   body.lesson-resizing           ->  body.lesson-resizing .ap-scope
 *   .card:hover                    ->  .ap-scope .card:hover
 *
 * Keyframes are renamed with a prefix (and `animation` declarations follow),
 * because @keyframes names are global and both sites define `fade-in`/`shake`.
 *
 * Theme attributes stay on <html> because the OS Academy shell owns the theme.
 * `scopeAttributes` (e.g. Kurdish `data-section`, `dir`) move onto the wrapper,
 * which is where the React layout now sets them.
 */
import selectorParser from 'postcss-selector-parser';

const ANIMATION_KEYWORDS = new Set([
  'none', 'infinite', 'normal', 'reverse', 'alternate', 'alternate-reverse',
  'forwards', 'backwards', 'both', 'running', 'paused', 'ease', 'ease-in',
  'ease-out', 'ease-in-out', 'linear', 'step-start', 'step-end', 'initial',
  'inherit', 'unset', 'revert',
]);

/** Splits a CSS value on a separator that is not inside parentheses. */
function splitTopLevel(value, separator) {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const ch of value) {
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    const isSeparator = separator === ' ' ? /\s/.test(ch) : ch === separator;
    if (isSeparator && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts;
}

export function prefixAnimationValue(value, prefix) {
  return splitTopLevel(value, ',')
    .map((animation) => splitTopLevel(animation.trim(), ' ')
      .map((token) => {
        if (!token) return token;
        if (/^[-+]?[\d.]/.test(token)) return token;            // number / time
        if (token.includes('(')) return token;                  // var(), cubic-bezier()
        if (ANIMATION_KEYWORDS.has(token.toLowerCase())) return token;
        if (token.startsWith(prefix)) return token;
        if (!/^-?[a-zA-Z_][\w-]*$/.test(token)) return token;
        return prefix + token;
      })
      .filter((token) => token !== '')
      .join(' '))
    .join(', ');
}

function isInsideKeyframes(node) {
  let parent = node.parent;
  while (parent) {
    if (parent.type === 'atrule' && /keyframes$/i.test(parent.name)) return true;
    parent = parent.parent;
  }
  return false;
}

/** Returns the compound selectors and the combinators between them. */
function splitCompounds(selector) {
  const compounds = [[]];
  const combinators = [];
  for (const node of selector.nodes) {
    if (node.type === 'combinator') {
      combinators.push(node);
      compounds.push([]);
    } else if (node.type !== 'comment') {
      compounds[compounds.length - 1].push(node);
    }
  }
  return { compounds, combinators };
}

const cleanNode = (node) => {
  const clone = node.clone();
  if (clone.spaces) clone.spaces = { before: '', after: '' };
  return String(clone);
};

function transformSelector(selector, options, rootSelector) {
  const { scope, htmlAttributes, scopeAttributes } = options;
  const scopeClass = scope.replace(/^\./, '');

  let alreadyScoped = false;
  selector.walkClasses((c) => { if (c.value === scopeClass) alreadyScoped = true; });
  if (alreadyScoped) return String(selector).trim();

  const { compounds, combinators } = splitCompounds(selector);
  const first = compounds[0];

  const restFrom = (index) => {
    let out = '';
    for (let i = index; i < compounds.length; i += 1) {
      out += String(combinators[i - 1]).replace(/^\s+|\s+$/g, (m) => (m ? ' ' : '')) || ' ';
      out += compounds[i].map(cleanNode).join('');
    }
    return out;
  };

  const attrName = (node) => node.attribute;
  const isTag = (node, name) => node.type === 'tag' && node.value.toLowerCase() === name;
  const hasRoot = first.some((n) => n.type === 'pseudo' && n.value.toLowerCase() === ':root');
  const firstTag = first.find((n) => n.type === 'tag');

  const partition = (nodes) => {
    const theme = [];
    const scoped = [];
    const other = [];
    for (const node of nodes) {
      if (node.type === 'attribute' && htmlAttributes.includes(attrName(node))) theme.push(node);
      else if (node.type === 'attribute' && scopeAttributes.includes(attrName(node))) scoped.push(node);
      else other.push(node);
    }
    return { theme, scoped, other };
  };

  const htmlPrefix = (themeNodes, extra = []) => (
    themeNodes.length || extra.length ? `html${[...themeNodes, ...extra].map(cleanNode).join('')} ` : ''
  );

  // --- :root[...] ---------------------------------------------------------
  if (hasRoot) {
    const withoutRoot = first.filter((n) => !(n.type === 'pseudo' && n.value.toLowerCase() === ':root'));
    const { theme, scoped, other } = partition(withoutRoot);
    const hasRest = compounds.length > 1;
    const target = hasRest ? scope : rootSelector;
    return `${htmlPrefix(theme)}${target}${[...scoped, ...other].map(cleanNode).join('')}${restFrom(1)}`.trim();
  }

  // --- html... ------------------------------------------------------------
  if (firstTag && isTag(firstTag, 'html') && first[0] === firstTag) {
    const extras = first.slice(1);
    const { theme, scoped, other } = partition(extras);
    const hasRest = compounds.length > 1;
    const target = !hasRest && theme.length ? rootSelector : scope;
    const onHtml = other.filter((n) => n.type !== 'pseudo' || !n.value.startsWith('::'));
    return `${htmlPrefix(theme, onHtml)}${target}${scoped.map(cleanNode).join('')}${restFrom(1)}`.trim();
  }

  // --- body... ------------------------------------------------------------
  if (firstTag && isTag(firstTag, 'body') && first[0] === firstTag) {
    const extras = first.slice(1);
    const pseudoElements = extras.filter((n) => n.type === 'pseudo' && n.value.startsWith('::'));
    const onBody = extras.filter((n) => !pseudoElements.includes(n));
    const bodyPrefix = onBody.length ? `body${onBody.map(cleanNode).join('')} ` : '';
    return `${bodyPrefix}${scope}${pseudoElements.map(cleanNode).join('')}${restFrom(1)}`.trim();
  }

  // --- [data-theme] / [data-section] only --------------------------------
  const onlyAttributes = first.length > 0 && first.every((n) => n.type === 'attribute');
  if (onlyAttributes) {
    const { theme, scoped, other } = partition(first);
    if (other.length === 0) {
      let restStart = 1;
      // `[data-theme="light"] body` addressed the page ground: that is now the wrapper.
      if (compounds.length > 1 && compounds[1].length === 1 && isTag(compounds[1][0], 'body')) {
        restStart = 2;
      }
      const hasRest = compounds.length > restStart;
      const target = hasRest ? scope : rootSelector;
      return `${htmlPrefix(theme)}${target}${scoped.map(cleanNode).join('')}${restFrom(restStart)}`.trim();
    }
  }

  // --- everything else: a descendant of the wrapper ------------------------
  return `${scope} ${String(selector).trim()}`;
}

export default function scopeLegacyCss({ rules }) {
  return {
    postcssPlugin: 'os-academy-scope-legacy-css',
    Once(root) {
      const file = (root.source?.input?.file ?? '').replace(/\\/g, '/');
      const rule = rules.find((r) => r.test.test(file));
      if (!rule) return;

      const options = {
        scope: rule.scope,
        htmlAttributes: rule.htmlAttributes ?? ['data-theme'],
        scopeAttributes: rule.scopeAttributes ?? [],
      };
      const baseName = file.split('/').pop();
      const rootSelector = rule.rootSelectorByFile?.[baseName] ?? rule.scope;
      const prefix = rule.keyframePrefix ?? '';

      if (prefix) {
        root.walkAtRules(/keyframes$/i, (atRule) => {
          const name = atRule.params.trim();
          if (!name.startsWith(prefix)) atRule.params = prefix + name;
        });
        root.walkDecls(/^(-webkit-)?animation(-name)?$/i, (decl) => {
          decl.value = prefixAnimationValue(decl.value, prefix);
        });
      }

      root.walkRules((cssRule) => {
        if (isInsideKeyframes(cssRule)) return;
        const ast = selectorParser().astSync(cssRule.selector);
        const scoped = ast.nodes.map((selector) => transformSelector(selector, options, rootSelector));
        cssRule.selector = [...new Set(scoped)].join(',\n');
      });
    },
  };
}

scopeLegacyCss.postcss = true;
