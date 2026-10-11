/** Joins class names, dropping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** 0-100, rounded, safe when total is 0. */
export function percent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((done / total) * 100)));
}

/** Today as YYYY-MM-DD in the learner's own timezone. */
export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Consecutive active days ending today (or yesterday, so a streak survives until midnight). */
export function streakFromDays(days: Iterable<string>): number {
  const set = new Set(days);
  if (set.size === 0) return 0;
  const today = dayKey();
  const yesterday = dayKey(new Date(Date.now() - 86_400_000));
  let cursor = set.has(today) ? today : set.has(yesterday) ? yesterday : null;
  let count = 0;
  while (cursor && set.has(cursor)) {
    count += 1;
    const previous = new Date(`${cursor}T00:00:00`);
    previous.setDate(previous.getDate() - 1);
    cursor = dayKey(previous);
  }
  return count;
}

/** "just now", "12 min ago", "3 h ago", "2 d ago", or a date. */
export function timeAgo(iso: string | number | null | undefined): string {
  if (iso === null || iso === undefined) return 'never';
  const time = typeof iso === 'number' ? iso : new Date(iso).getTime();
  if (Number.isNaN(time)) return '—';
  const seconds = Math.round((Date.now() - time) / 1000);
  if (seconds < 45) return 'just now';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} d ago`;
  return new Date(time).toLocaleDateString();
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

/** Initials for an avatar: "Ada Lovelace" -> "AL", "ada@example.com" -> "A". */
export function initials(nameOrEmail: string): string {
  const base = nameOrEmail.includes('@') ? nameOrEmail.split('@')[0] : nameOrEmail;
  const words = base.trim().split(/[\s._-]+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
