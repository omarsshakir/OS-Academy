/**
 * Why an examination action was refused, with the status the pages act on:
 * 404 an attempt this browser does not have, 409 a paper already handed in or
 * a level without enough questions, 400 an answer that does not fit the paper,
 * 0 storage the browser will not let the site use.
 */
export class ExamError extends Error {
  readonly status: number;
  readonly detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.name = 'ExamError';
    this.status = status;
    this.detail = detail;
  }
}

export const STORAGE_REFUSED =
  'Your browser is not letting this site save, so the examination cannot be kept. '
  + 'Allow site data for this site (or leave private browsing) and try again.';
