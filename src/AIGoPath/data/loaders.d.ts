/** Types for the on-demand AIGoPath content loaders (loaders.js). */

export interface ReferenceEntry {
  id: string;
  name: string;
  tag: string;
  stands: string;
  blurb: string;
}

export declare function loadAllLevels(): Promise<Record<string, unknown[]>>;
export declare function loadReference(id: 'fundamentals' | 'objects' | 'libraries'): Promise<ReferenceEntry[]>;
export declare function loadBugBounty(): Promise<unknown[]>;
export declare function loadCodeMirror(): Promise<unknown>;
