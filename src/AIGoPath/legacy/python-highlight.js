/* =========================================================
   AIGoPath — Python syntax highlighter (VS Code Dark+ colours).

   One copy for the whole Programming platform. The lesson player and the
   three reference libraries each used to carry their own identical copy.
   Spaces are emitted as &nbsp; so indentation survives HTML whitespace
   collapsing.
   ========================================================= */

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
]);

const BUILTINS = new Set([
  'abs', 'all', 'any', 'ascii', 'bin', 'bool', 'bytearray', 'bytes', 'callable',
  'chr', 'classmethod', 'compile', 'complex', 'delattr', 'dict', 'dir', 'divmod',
  'enumerate', 'eval', 'exec', 'filter', 'float', 'format', 'frozenset', 'getattr',
  'globals', 'hasattr', 'hash', 'help', 'hex', 'id', 'input', 'int', 'isinstance',
  'issubclass', 'iter', 'len', 'list', 'locals', 'map', 'max', 'memoryview', 'min',
  'next', 'object', 'oct', 'open', 'ord', 'pow', 'print', 'property', 'range',
  'repr', 'reversed', 'round', 'set', 'setattr', 'slice', 'sorted', 'staticmethod',
  'str', 'sum', 'super', 'tuple', 'type', 'vars', 'zip',
  'ArithmeticError', 'AssertionError', 'AttributeError', 'BaseException',
  'BufferError', 'ChildProcessError', 'ConnectionError', 'DeprecationWarning',
  'EOFError', 'EnvironmentError', 'Exception', 'FileExistsError',
  'FileNotFoundError', 'FloatingPointError', 'FutureWarning', 'GeneratorExit',
  'IOError', 'ImportError', 'ImportWarning', 'IndentationError', 'IndexError',
  'InterruptedError', 'IsADirectoryError', 'KeyError', 'KeyboardInterrupt',
  'LookupError', 'MemoryError', 'ModuleNotFoundError', 'NameError',
  'NotADirectoryError', 'NotImplemented', 'NotImplementedError', 'OSError',
  'OverflowError', 'PermissionError', 'RecursionError', 'ReferenceError',
  'RuntimeError', 'RuntimeWarning', 'StopAsyncIteration', 'StopIteration',
  'SyntaxError', 'SyntaxWarning', 'SystemError', 'SystemExit', 'TabError',
  'TimeoutError', 'TypeError', 'UnboundLocalError', 'UnicodeDecodeError',
  'UnicodeEncodeError', 'UnicodeError', 'UnicodeWarning', 'UserWarning',
  'ValueError', 'Warning', 'ZeroDivisionError',
]);

const COLOURS = {
  kw: '#569CD6',  /* blue   – keywords             */
  str: '#CE9178', /* orange – strings              */
  num: '#B5CEA8', /* green  – numbers              */
  cmt: '#6A9955', /* green  – comments (italic)    */
  fn: '#DCDCAA',  /* yellow – function def names   */
  tp: '#4EC9B0',  /* teal   – class names, builtins */
  slf: '#9CDCFE', /* blue   – self / cls           */
  dec: '#C586C0', /* purple – decorators           */
  def: '#D4D4D4', /* grey   – default text         */
};

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function tok(colour, text, italic) {
  return `<span style="color:${colour}${italic ? ';font-style:italic' : ''}">${esc(text).replace(/ /g, '&nbsp;')}</span>`;
}

/** Highlights one line of Python. */
export function syntaxHighlightPython(line) {
  const C = COLOURS;
  let out = '';
  let i = 0;
  const s = line;
  const n = line.length;
  let defNext = false;
  let clsNext = false;

  while (i < n) {
    const ch = s[i];

    if (ch === ' ') { out += '&nbsp;'; i++; continue; }

    if (ch === '#') { out += tok(C.cmt, s.slice(i), true); break; }

    /* string, with an optional prefix: f b r u rb fr … */
    {
      let pl = 0;
      const isQuote = (c) => c === '"' || c === "'";
      if (/[fFbBrRuU]/.test(ch)) {
        if (isQuote(s[i + 1])) pl = 1;
        else if (/[fFbBrRuU]/.test(s[i + 1] || '') && isQuote(s[i + 2])) pl = 2;
      }
      const qi = i + pl;
      if (pl > 0 || isQuote(ch)) {
        if (isQuote(s[qi])) {
          const q = s[qi];
          const triple = s.slice(qi, qi + 3) === q.repeat(3);
          const close = triple ? q.repeat(3) : q;
          let j = qi + close.length;
          while (j < n) {
            if (s[j] === '\\') { j += 2; continue; }
            if (s.slice(j, j + close.length) === close) { j += close.length; break; }
            j++;
          }
          out += tok(C.str, s.slice(i, j));
          i = j; defNext = clsNext = false; continue;
        }
      }
    }

    /* number */
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(s[i + 1] || ''))) {
      let j = i;
      if (ch === '0' && /[xXoObB]/.test(s[i + 1] || '')) {
        j += 2; while (j < n && /[0-9a-fA-F_]/.test(s[j])) j++;
      } else {
        while (j < n && /[0-9_]/.test(s[j])) j++;
        if (j < n && s[j] === '.') { j++; while (j < n && /[0-9_]/.test(s[j])) j++; }
        if (j < n && /[eE]/.test(s[j])) {
          j++;
          if (j < n && /[+-]/.test(s[j])) j++;
          while (j < n && /[0-9_]/.test(s[j])) j++;
        }
        if (j < n && /[jJ]/.test(s[j])) j++;
      }
      out += tok(C.num, s.slice(i, j));
      i = j; defNext = clsNext = false; continue;
    }

    /* decorator */
    if (ch === '@') {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_.]/.test(s[j])) j++;
      out += tok(C.dec, s.slice(i, j));
      i = j; continue;
    }

    /* identifier / keyword */
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i;
      while (j < n && /[a-zA-Z0-9_]/.test(s[j])) j++;
      const w = s.slice(i, j);
      if (defNext) { out += tok(C.fn, w); defNext = false; }
      else if (clsNext) { out += tok(C.tp, w); clsNext = false; }
      else if (KEYWORDS.has(w)) {
        out += tok(C.kw, w);
        if (w === 'def') defNext = true;
        if (w === 'class') clsNext = true;
      }
      else if (w === 'self' || w === 'cls') { out += tok(C.slf, w); }
      else if (BUILTINS.has(w)) { out += tok(C.tp, w); }
      else { out += tok(C.def, w); }
      i = j; continue;
    }

    /* operators and punctuation */
    out += esc(ch); i++;
  }
  return out;
}

/** Highlights a whole block, keeping line breaks. */
export function highlightCode(code) {
  return String(code).split('\n').map(syntaxHighlightPython).join('\n');
}
