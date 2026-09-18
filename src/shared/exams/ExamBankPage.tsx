import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle, CheckCircle2, ClipboardList, Filter, Library, ListChecks, Pencil,
  Plus, Search, Trash2, X,
} from 'lucide-react';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/Progress';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { cx, timeAgo } from '@/shared/utilities/format';
import {
  EXAM_SITES, createBankQuestion, getBankOverview, listAttempts, listBankQuestions,
  retireBankQuestion, updateBankQuestion,
  type AdminExamAttemptRow, type AdminExamQuestion, type ExamBankOverview, type ExamSite,
} from './api';
import './exams.css';

const LEVELS = [
  { id: 'a1', code: 'A1' }, { id: 'a2', code: 'A2' }, { id: 'b1', code: 'B1' },
  { id: 'b2', code: 'B2' }, { id: 'c1', code: 'C1' }, { id: 'c1plus', code: 'C+' },
];

const KINDS = [
  'meaning', 'reverse', 'cloze', 'grammar', 'correct-sentence', 'error', 'translate',
  'reading', 'context', 'usage', 'pronunciation', 'forms', 'synonym', 'antonym',
  'order', 'dialogue', 'number', 'listening',
];

const CATEGORIES = [
  'vocabulary', 'grammar', 'reading', 'pronunciation', 'usage', 'translation',
  'numbers', 'listening', 'alphabet',
];

const PAGE = 25;

/**
 * The question banks, for administrators.
 *
 * This is the one place in the application where answer keys are shown, which
 * is the point: an editor cannot check a question without seeing which option
 * is right. The route is behind the same administrator gate as the accounts
 * console, and the API behind `require_admin`.
 *
 * Questions are retired rather than deleted. Attempts already sat name their
 * questions by id, so removing a row would leave those papers unmarkable; a
 * retired question simply stops being drawn.
 */
export default function ExamBankPage({ site }: { site: ExamSite }) {
  const [overview, setOverview] = useState<ExamBankOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<'banks' | 'questions' | 'attempts'>('banks');

  const load = useCallback(() => {
    setError(null);
    getBankOverview(site)
      .then(setOverview)
      .catch((cause: unknown) => setError(
        cause instanceof ApiError ? cause.message : 'The question banks could not be read.',
      ));
  }, [site]);

  useEffect(load, [load]);

  if (error && !overview) return <ErrorState message={error} onRetry={load} />;
  if (!overview) return <LoadingState label="Reading the question banks…" />;

  return (
    <div className="os-exam">
      <header className="os-page-header">
        <p className="os-eyebrow">Administration</p>
        <h1 className="os-page-title">Examination banks</h1>
        <p className="os-page-desc">
          Every level needs {overview.bank_target} questions to be complete.
          Each attempt draws {overview.exam_size} of them at random.
        </p>
      </header>

      <div className="os-segmented" role="group" aria-label="Exam administration">
        {([
          ['banks', 'Banks', Library],
          ['questions', 'Questions', ListChecks],
          ['attempts', 'Attempts', ClipboardList],
        ] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            className="os-segmented__item"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
          >
            <Icon size={15} aria-hidden />
            {label}
          </button>
        ))}
      </div>

      {tab === 'banks' && <Banks overview={overview} />}
      {tab === 'questions' && <Questions site={site} onChanged={load} />}
      {tab === 'attempts' && <Attempts site={site} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Banks({ overview }: { overview: ExamBankOverview }) {
  return (
    <>
      <div className="os-stat-grid">
        <div className="os-stat-card">
          <p className="os-stat__label">Questions in total</p>
          <p className="os-stat__value">
            {overview.sites.reduce((sum, site) => sum + site.total, 0)}
          </p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat__label">Attempts</p>
          <p className="os-stat__value">{overview.attempts}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat__label">Submitted</p>
          <p className="os-stat__value">{overview.submitted}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat__label">Pass rate</p>
          <p className="os-stat__value">
            {overview.pass_rate == null ? '—' : `${overview.pass_rate}%`}
          </p>
        </div>
      </div>

      <div className="os-alert os-alert--warning" role="note">
        <AlertTriangle size={16} aria-hidden />
        <span>
          <strong>KurdishPath’s levels are provisional.</strong> KurdishPath’s
          curriculum carries no CEFR ladder, so its six levels are derived from
          a three-way difficulty tag: beginner → A1/A2, intermediate → B1/B2,
          advanced → C1/C+. The three bands are ordered correctly, but the two
          levels inside each band are of the same difficulty and need editorial
          review before they are presented as CEFR.
        </span>
      </div>

      <div className="os-bank-grid">
        {overview.sites.map((site) => (
          <article key={site.site} className="os-card os-card--pad">
            <div className="os-exam-bar__group" style={{ justifyContent: 'space-between' }}>
              <h2 className="os-section-title" style={{ fontSize: '1rem' }}>{site.brand}</h2>
              {site.ready ? (
                <span className="os-badge os-badge--success">
                  <CheckCircle2 size={13} aria-hidden /> Complete
                </span>
              ) : (
                <span className="os-badge os-badge--warning">
                  {site.total} / {site.target}
                </span>
              )}
            </div>
            <div className="os-bank-levels" style={{ marginTop: '0.75rem' }}>
              {site.levels.map((level) => (
                <div key={level.level} className="os-bank-level">
                  <span className="os-bank-level__code">{level.code}</span>
                  <ProgressBar
                    className="os-bank-level__bar"
                    value={(level.count / level.target) * 100}
                    label={`${site.brand} ${level.code}`}
                    size="sm"
                  />
                  <span>{level.count} / {level.target}</span>
                  <span aria-hidden>{level.ready ? '✓' : '·'}</span>
                  <span className="sr-only">
                    {level.ready ? 'complete' : 'below target'}
                  </span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */

const EMPTY = {
  site: 'english' as ExamSite,
  level: 'a1',
  kind: 'meaning',
  category: 'vocabulary',
  prompt: '',
  passage: '',
  options: ['', '', '', ''],
  answer_index: 0,
  explanation: '',
};

function Questions({ site, onChanged }: { site: ExamSite; onChanged: () => void }) {
  const [filters, setFilters] = useState({ target: site as ExamSite, level: '', category: '', kind: '', search: '' });
  const [offset, setOffset] = useState(0);
  const [page, setPage] = useState<{ total: number; rows: AdminExamQuestion[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<AdminExamQuestion | null>(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ ...EMPTY });

  const load = useCallback(() => {
    setError(null);
    listBankQuestions(site, { ...filters, offset, limit: PAGE })
      .then((data) => setPage({ total: data.total, rows: data.rows }))
      .catch((cause: unknown) => setError(
        cause instanceof ApiError ? cause.message : 'The questions could not be listed.',
      ));
  }, [site, filters, offset]);

  useEffect(load, [load]);

  const change = (patch: Partial<typeof filters>) => {
    setOffset(0);
    setFilters((current) => ({ ...current, ...patch }));
  };

  const retire = async (question: AdminExamQuestion) => {
    if (!window.confirm(`Retire ${question.qid}? It will stop being drawn, and papers already sat keep it.`)) return;
    try {
      await retireBankQuestion(site, question.id);
      load();
      onChanged();
    } catch (cause: unknown) {
      setError(cause instanceof ApiError ? cause.message : 'That question could not be retired.');
    }
  };

  const save = async () => {
    try {
      if (editing) {
        await updateBankQuestion(site, editing.id, {
          level: editing.level, kind: editing.kind, category: editing.category,
          prompt: editing.prompt, passage: editing.passage, options: editing.options,
          answer_index: editing.answer_index, explanation: editing.explanation,
        });
        setEditing(null);
      } else {
        await createBankQuestion(site, draft);
        setCreating(false);
        setDraft({ ...EMPTY });
      }
      load();
      onChanged();
    } catch (cause: unknown) {
      setError(cause instanceof ApiError ? cause.message : 'That question could not be saved.');
    }
  };

  return (
    <>
      <div className="os-card os-card--pad">
        <div className="os-bank-filters">
          <label className="os-field">
            <span className="os-label">Site</span>
            <select className="os-select" value={filters.target}
                    onChange={(event) => change({ target: event.target.value as ExamSite })}>
              {EXAM_SITES.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
          <label className="os-field">
            <span className="os-label">Level</span>
            <select className="os-select" value={filters.level}
                    onChange={(event) => change({ level: event.target.value })}>
              <option value="">All</option>
              {LEVELS.map((level) => <option key={level.id} value={level.id}>{level.code}</option>)}
            </select>
          </label>
          <label className="os-field">
            <span className="os-label">Category</span>
            <select className="os-select" value={filters.category}
                    onChange={(event) => change({ category: event.target.value })}>
              <option value="">All</option>
              {CATEGORIES.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
          <label className="os-field">
            <span className="os-label">Kind</span>
            <select className="os-select" value={filters.kind}
                    onChange={(event) => change({ kind: event.target.value })}>
              <option value="">All</option>
              {KINDS.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
          <label className="os-field" style={{ flex: 1, minWidth: '12rem' }}>
            <span className="os-label"><Search size={12} aria-hidden /> Search</span>
            <input
              className="os-input"
              value={filters.search}
              placeholder="id, prompt or source"
              onChange={(event) => change({ search: event.target.value })}
            />
          </label>
          <button type="button" className="os-btn os-btn--platform os-btn--sm"
                  onClick={() => { setDraft({ ...EMPTY, site: filters.target }); setCreating(true); }}>
            <Plus size={15} aria-hidden /> Add
          </button>
        </div>
      </div>

      {error && <div className="os-alert os-alert--error" role="alert">{error}</div>}
      {!page ? <LoadingState label="Listing questions…" /> : (
        <>
          <div className="os-bank-pager">
            <span><Filter size={13} aria-hidden /> {page.total} question{page.total === 1 ? '' : 's'}</span>
            <span>
              <button type="button" className="os-btn os-btn--ghost os-btn--sm"
                      disabled={offset === 0}
                      onClick={() => setOffset(Math.max(0, offset - PAGE))}>Previous</button>
              {' '}{Math.floor(offset / PAGE) + 1} / {Math.max(1, Math.ceil(page.total / PAGE))}{' '}
              <button type="button" className="os-btn os-btn--ghost os-btn--sm"
                      disabled={offset + PAGE >= page.total}
                      onClick={() => setOffset(offset + PAGE)}>Next</button>
            </span>
          </div>

          <div className="os-exam-review">
            {page.rows.map((question) => (
              <article key={question.id} className="os-bank-question">
                <div className="os-bank-question__head">
                  <span className="os-bank-question__qid">{question.qid}</span>
                  <span>{question.level.toUpperCase().replace('PLUS', '+')}</span>
                  <span>·</span>
                  <span>{question.kind}</span>
                  <span>·</span>
                  <span>{question.category}</span>
                  {question.source && <><span>·</span><span>{question.source}</span></>}
                  {!question.is_active && <span className="os-badge os-badge--warning">Retired</span>}
                  <span style={{ marginInlineStart: 'auto' }}>{timeAgo(question.updated_at)}</span>
                  <button type="button" className="os-btn os-btn--ghost os-btn--sm"
                          onClick={() => setEditing({ ...question })} aria-label={`Edit ${question.qid}`}>
                    <Pencil size={14} aria-hidden />
                  </button>
                  {question.is_active && (
                    <button type="button" className="os-btn os-btn--ghost os-btn--sm"
                            onClick={() => retire(question)} aria-label={`Retire ${question.qid}`}>
                      <Trash2 size={14} aria-hidden />
                    </button>
                  )}
                </div>
                {question.passage && <p className="os-exam-passage" dir="auto">{question.passage}</p>}
                <p style={{ fontWeight: 600 }} dir="auto">{question.prompt}</p>
                <ul className="os-bank-options">
                  {question.options.map((option, index) => (
                    <li key={index} data-right={index === question.answer_index}>
                      <span aria-hidden>{'ABCDEFGH'[index]}</span>
                      <span dir="auto">{option}</span>
                    </li>
                  ))}
                </ul>
                {question.explanation && <p className="os-exam-why" dir="auto">{question.explanation}</p>}
              </article>
            ))}
          </div>
        </>
      )}

      <Editor
        open={creating || editing !== null}
        title={editing ? `Edit ${editing.qid}` : 'Add a question'}
        value={editing ?? draft}
        isNew={!editing}
        onChange={(patch) => (editing
          ? setEditing({ ...editing, ...patch } as AdminExamQuestion)
          : setDraft({ ...draft, ...patch }))}
        onClose={() => { setCreating(false); setEditing(null); }}
        onSave={save}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */

type Editable = {
  site?: ExamSite; level: string; kind: string; category: string;
  prompt: string; passage: string; options: string[]; answer_index: number;
  explanation: string;
};

function Editor({
  open, title, value, isNew, onChange, onClose, onSave,
}: {
  open: boolean; title: string; value: Editable; isNew: boolean;
  onChange: (patch: Partial<Editable>) => void;
  onClose: () => void; onSave: () => void;
}) {
  const setOption = (index: number, text: string) => {
    const options = [...value.options];
    options[index] = text;
    onChange({ options });
  };

  const valid = value.prompt.trim().length > 0
    && value.options.filter((option) => option.trim()).length >= 3
    && value.options[value.answer_index]?.trim();

  return (
    <Modal
      open={open}
      title={title}
      onClose={onClose}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--ghost" onClick={onClose}>Cancel</button>
          <button type="button" className="os-btn os-btn--platform" onClick={onSave} disabled={!valid}>
            Save
          </button>
        </>
      )}
    >
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {isNew && (
          <label className="os-field">
            <span className="os-label">Site</span>
            <select className="os-select" value={value.site}
                    onChange={(event) => onChange({ site: event.target.value as ExamSite })}>
              {EXAM_SITES.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
        )}
        <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <label className="os-field">
            <span className="os-label">Level</span>
            <select className="os-select" value={value.level}
                    onChange={(event) => onChange({ level: event.target.value })}>
              {LEVELS.map((level) => <option key={level.id} value={level.id}>{level.code}</option>)}
            </select>
          </label>
          <label className="os-field">
            <span className="os-label">Kind</span>
            <select className="os-select" value={value.kind}
                    onChange={(event) => onChange({ kind: event.target.value })}>
              {KINDS.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
          <label className="os-field">
            <span className="os-label">Category</span>
            <select className="os-select" value={value.category}
                    onChange={(event) => onChange({ category: event.target.value })}>
              {CATEGORIES.map((id) => <option key={id} value={id}>{id}</option>)}
            </select>
          </label>
        </div>

        <label className="os-field">
          <span className="os-label">Passage (optional)</span>
          <input className="os-input" value={value.passage}
                 onChange={(event) => onChange({ passage: event.target.value })} />
        </label>

        <label className="os-field">
          <span className="os-label">Question</span>
          <input className="os-input" value={value.prompt}
                 onChange={(event) => onChange({ prompt: event.target.value })} />
        </label>

        <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'grid', gap: '0.4rem' }}>
          <legend className="os-label">Options — select the correct one</legend>
          {value.options.map((option, index) => (
            <div key={index} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input
                type="radio"
                name="os-bank-answer"
                checked={value.answer_index === index}
                onChange={() => onChange({ answer_index: index })}
                aria-label={`Option ${'ABCDEFGH'[index]} is correct`}
              />
              <input
                className="os-input"
                value={option}
                placeholder={`Option ${'ABCDEFGH'[index]}`}
                onChange={(event) => setOption(index, event.target.value)}
              />
              {value.options.length > 3 && (
                <button
                  type="button"
                  className="os-btn os-btn--ghost os-btn--sm"
                  aria-label={`Remove option ${'ABCDEFGH'[index]}`}
                  onClick={() => {
                    const options = value.options.filter((_, at) => at !== index);
                    onChange({
                      options,
                      answer_index: Math.min(value.answer_index, options.length - 1),
                    });
                  }}
                >
                  <X size={14} aria-hidden />
                </button>
              )}
            </div>
          ))}
          {value.options.length < 6 && (
            <button type="button" className="os-btn os-btn--ghost os-btn--sm"
                    onClick={() => onChange({ options: [...value.options, ''] })}>
              <Plus size={13} aria-hidden /> Add an option
            </button>
          )}
        </fieldset>

        <label className="os-field">
          <span className="os-label">Explanation</span>
          <input className="os-input" value={value.explanation}
                 onChange={(event) => onChange({ explanation: event.target.value })} />
        </label>
      </div>
    </Modal>
  );
}

/* ------------------------------------------------------------------ */

function Attempts({ site }: { site: ExamSite }) {
  const [rows, setRows] = useState<AdminExamAttemptRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [target, setTarget] = useState<'' | ExamSite>('');

  useEffect(() => {
    setError(null);
    listAttempts(site, target ? { target } : {})
      .then(setRows)
      .catch((cause: unknown) => setError(
        cause instanceof ApiError ? cause.message : 'The attempts could not be listed.',
      ));
  }, [site, target]);

  if (error) return <div className="os-alert os-alert--error" role="alert">{error}</div>;
  if (!rows) return <LoadingState label="Reading attempts…" />;

  return (
    <>
      <div className="os-bank-filters">
        <label className="os-field">
          <span className="os-label">Site</span>
          <select className="os-select" value={target}
                  onChange={(event) => setTarget(event.target.value as '' | ExamSite)}>
            <option value="">All sites</option>
            {EXAM_SITES.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>
        </label>
      </div>

      {rows.length === 0 ? (
        <div className="os-card os-card--pad">
          <p className="os-page-desc">No exams have been sat yet.</p>
        </div>
      ) : (
        <div className="os-exam-history">
          {rows.map((row) => (
            <div key={row.id} className="os-exam-history__row">
              <span className="os-exam-history__level">
                {row.level.toUpperCase().replace('PLUS', '+')}
              </span>
              <span>{row.user_name || row.user_email}</span>
              <span className="os-exam-level__meta">{row.site}</span>
              {row.status === 'in_progress' ? (
                <span className="os-badge os-badge--muted">In progress</span>
              ) : (
                <span className={cx('os-badge', row.passed ? 'os-badge--success' : 'os-badge--error')}>
                  {row.score}/{row.size} · {row.percentage}%
                </span>
              )}
              <span className="os-exam-history__when">
                {timeAgo(row.submitted_at ?? row.started_at)}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
