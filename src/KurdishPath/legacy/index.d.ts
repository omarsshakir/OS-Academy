/** Types for KurdishPath's page logic (plain ES modules in this folder). */

export type KurdishRender = (
  container: HTMLElement,
  params: Record<string, string | undefined>,
) => void | (() => void) | Promise<void | (() => void)>;

export declare function initToasts(root: HTMLElement): void;
export declare function initModal(root: HTMLElement): void;
export declare function initSpotlight(): void;

export declare const renderHomePage: KurdishRender;
export declare const renderAlphabetPage: KurdishRender;
export declare const renderAlphabetDetailPage: KurdishRender;
export declare const renderVocabularyPage: KurdishRender;
export declare const renderGrammarPage: KurdishRender;
export declare const renderGrammarTopicPage: KurdishRender;
export declare const renderListeningPage: KurdishRender;
export declare const renderListeningActivityPage: KurdishRender;
export declare const renderNumbersPage: KurdishRender;
export declare const renderNumbersTopicPage: KurdishRender;
export declare const renderNumbersGamePage: KurdishRender;
