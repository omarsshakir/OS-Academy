/** Types for the on-demand AIGoPath content loaders (loaders.js). */

export interface ReferenceEntry {
  id: string;
  name: string;
  tag: string;
  stands: string;
  blurb: string;
}

export interface LoadedLevels {
  /** The tracks whose lessons this page needs, keyed by category. */
  levels: Record<string, unknown[]>;
  /** Every lesson as { id, category, order? } — enough for counts and unlocks. */
  index: Array<{ id: number; category: string; order?: number }>;
}
export declare function loadLevels(category?: string): Promise<LoadedLevels>;
export declare function loadReference(id: 'fundamentals' | 'objects' | 'libraries'): Promise<ReferenceEntry[]>;
export declare function loadBugBounty(): Promise<unknown[]>;
export declare function loadCodeMirror(): Promise<unknown>;
