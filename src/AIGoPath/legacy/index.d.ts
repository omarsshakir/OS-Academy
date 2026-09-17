/** Types for AIGoPath's page logic (plain ES modules in this folder). */

/**
 * Every page mounts into its container with a context object carrying the
 * lifecycle, route params and whatever data or services that page needs.
 */
export type ProgrammingMount = (root: HTMLElement, context: Record<string, unknown>) => void;

export declare const mountProgrammingHome: ProgrammingMount;
export declare const mountLessonEngine: ProgrammingMount;
export declare const mountChatTutor: ProgrammingMount;
export declare const mountReferenceList: ProgrammingMount;
export declare const mountReferenceDetail: ProgrammingMount;
export declare const mountBugBounty: ProgrammingMount;
export declare const mountExamHall: ProgrammingMount;
export declare const mountAdminConsole: ProgrammingMount;
