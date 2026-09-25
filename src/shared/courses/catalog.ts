import programmingCatalog from '@/generated/programming-catalog.json';
import turkishCatalog from '@/generated/turkish-catalog.json';
import englishCatalog from '@/generated/english-catalog.json';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import type { PlatformId } from '@/shared/platforms';

/**
 * The OS Academy course catalogue, as learners see it.
 *
 * The academy SELLS four products (the `products` table): one opens every
 * technology course, and one each opens Turkish, English and Kurdish. Behind
 * them are four learning environments. This file is the public layer on top:
 * each course a learner can choose, described from the real content — every
 * count below is read from the generated catalogues, and every curriculum
 * module is a group of real lesson topics. Prices and availability come from
 * the server at run time (/api/commerce/products), never from here.
 *
 * A future course is added here with `status: 'coming-soon'` and no product;
 * nothing else in the site needs to change.
 */

/**
 * The families the catalogue is browsed by.
 *
 * Technology and Languages are what the academy teaches today. Engineering,
 * Design and Business exist because the roadmap does: announcing twenty
 * subjects under "Technology" would tell a learner nothing about where the
 * academy is going.
 */
export type CourseCategory =
  | 'technology' | 'engineering' | 'design' | 'business' | 'languages';

/** How each family is named to learners, in the catalogue and on a course. */
export const CATEGORY_LABEL: Record<CourseCategory, string> = {
  technology: 'Technology',
  engineering: 'Engineering',
  design: 'Design',
  business: 'Business',
  languages: 'Languages',
};

/**
 * The small label above a course's title.
 *
 * A language course says "Language"; everything else says what it is about.
 * Written once because it used to be a `category === 'technology' ? … : …`
 * ternary repeated in six places, which would have labelled every engineering
 * course a language the moment the catalogue grew past two families.
 */
export const courseKicker = (course: Course): string =>
  (course.category === 'languages' ? 'Language' : course.topic);
export type CourseStatus = 'available' | 'coming-soon';
export type CourseVisual =
  | 'python' | 'applications' | 'interface' | 'ai' | 'security' | 'data' | 'web' | 'automation'
  | 'turkish' | 'english' | 'kurdish' | 'arabic' | 'german' | 'spanish'
  /**
   * An announced course that has no artwork yet: the card draws its gradient
   * and nothing else. Deliberately plain — a roadmap item should not look as
   * finished as a course somebody can actually take, and inventing a picture
   * for a curriculum that does not exist would say it is further along than it
   * is.
   */
  | 'planned';

export interface CourseModule {
  title: string;
  detail: string;
  /** How many lessons/levels/items, when the content says so. */
  count?: number;
  unit?: string;
}

export interface CourseFact {
  value: string;
  label: string;
}

/**
 * The product that sells a course. Six technology courses are sold
 * individually (the slug is the course's own), the Technology Complete Bundle
 * sells all six under `aigopath`, and each language has its own product.
 *
 * The server decides prices and what each product opens; this type only says
 * which product a course belongs to.
 */
export type ProductSlug =
  | 'python-programming' | 'artificial-intelligence' | 'cybersecurity'
  | 'data-analysis' | 'application-development' | 'user-interface-development'
  | 'aigopath' | 'turkishpath' | 'englishpath' | 'kurdishpath';

export interface Course {
  slug: string;
  title: string;
  /** One line under the title on the course page. */
  tagline: string;
  /** For cards: one or two sentences. */
  summary: string;
  /** The course page's overview. */
  overview: string[];
  category: CourseCategory;
  /** The interest a learner filters by, e.g. "Artificial Intelligence". */
  topic: string;
  visual: CourseVisual;
  status: CourseStatus;
  /** The range of levels the content itself carries. */
  levels: string[];
  levelKind: 'skill' | 'cefr' | 'topics';
  /** Languages the explanations are given in. */
  instruction: string[];
  skills: string[];
  audience: string[];
  prerequisites: string[];
  modules: CourseModule[];
  facts: CourseFact[];
  /** Assessments, practice and tools included with the course. */
  includes: string[];
  /** The product whose enrollment opens this course. */
  productSlug?: ProductSlug;
  site?: PlatformId;
  /** Where learning starts (and continues) once enrolled. */
  entryPath?: string;
  featured?: boolean;
  keywords: string[];
}

/* ------------------------------------------------------------------------ */
/* Real counts                                                               */
/* ------------------------------------------------------------------------ */

type TrackId = keyof typeof programmingCatalog.categories;
const track = (id: TrackId) => programmingCatalog.categories[id].length;
const trackTopics = (id: TrackId): Record<string, number> =>
  (programmingCatalog as unknown as { topics: Record<string, Record<string, number>> }).topics[id] ?? {};

/** Lessons in a track whose topic is one of `tags` (a tag ending in * is a prefix). */
function topicCount(id: TrackId, tags: string[]): number {
  const topics = trackTopics(id);
  return Object.entries(topics)
    .filter(([name]) => tags.some((tag) => (tag.endsWith('*') ? name.startsWith(tag.slice(0, -1)) : name === tag)))
    .reduce((sum, [, n]) => sum + n, 0);
}

function modulesOf(id: TrackId, spec: Array<[string, string[], string]>): CourseModule[] {
  return spec
    .map(([title, tags, detail]) => ({ title, detail, count: topicCount(id, tags), unit: 'lessons' }))
    .filter((module) => module.count > 0);
}

/**
 * A course's Concept Clarity library.
 *
 * This is a second way to learn the same subject, not more curriculum: every
 * concept is a short self-contained example and none of them is locked behind
 * another, so a learner can open one directly. The count comes from the
 * generated catalogue, which is generated from the lesson data itself.
 */
const clarityModule = (id: TrackId, detail: string): CourseModule => ({
  title: 'Concept Clarity',
  detail,
  count: track(id),
  unit: 'concepts',
});

/** How many concepts a course's clarity library holds — for the facts strip. */
const conceptClarityCount = (id: TrackId) => track(id);

const n = (value: number) => value.toLocaleString('en-US');
const tech = programmingCatalog;
const pythonLevels = track('python-basics') + track('concept-fusion') + track('concept-clarity');
const TECH_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
/** Filled in below from the course's own module list. */
const MODULES = '#modules';

/* ------------------------------------------------------------------------ */
/* Technology                                                                */
/* ------------------------------------------------------------------------ */

const technology: Course[] = [
  {
    slug: 'python-programming',
    title: 'Python Programming',
    tagline: 'From your first line of code to confident, idiomatic Python.',
    summary: 'Learn Python step by step — predict what code does, step through it line by line, then learn the professional practice around it.',
    overview: [
      'A complete path through Python: variables and types, conditions and loops, functions, collections, files and errors, classes, modules, and the algorithms and patterns professionals use every day.',
      'Every level shows real code. You predict its output, then step through the program line by line and see what it prints — with an AI tutor on hand when you are stuck.',
    ],
    category: 'technology',
    topic: 'Programming',
    visual: 'python',
    status: 'available',
    levels: TECH_LEVELS,
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['Python', 'Problem solving', 'Algorithms', 'Debugging', 'Object-oriented programming'],
    audience: [
      'Complete beginners who want a structured start in programming',
      'Self-taught learners filling the gaps in their Python',
      'Anyone preparing for the other technology courses',
    ],
    prerequisites: ['None — the course starts from your first line of code.'],
    modules: [
      {
        title: 'Python Basics',
        detail: 'Output, variables and types, operators, conditions, loops, strings, lists, dictionaries, tuples and sets, functions, files, exceptions, classes, modules, sorting and searching, generators, decorators, comprehensions and type hints.',
        count: topicCount('python-basics', ['Question']),
        unit: 'levels',
      },
      {
        title: 'Professional Python',
        detail: 'Reading tracebacks, debugging, writing tests, argparse tools, pathlib, dates and timezones, JSON and CSV, encodings, regular expressions, collections, itertools, functools, generators, context managers, dataclasses, type hints, logging, dependencies, packaging, performance and concurrency.',
        count: topicCount('python-basics', ['Professional']),
        unit: 'levels',
      },
      {
        title: 'Concept Fusion',
        detail: 'Each level fuses one new concept into the same evolving program, so you learn how the pieces work together in real software.',
        count: track('concept-fusion'),
        unit: 'levels',
      },
      clarityModule('concept-clarity',
        'The same concepts taught the opposite way: one short, self-contained example '
        + 'per concept, none of them locked behind any other.'),
      {
        title: 'Debugging Practice',
        detail: 'Real programs with one deliberate bug each. Find it, fix it, and let the tests confirm your fix.',
        count: tech.bugBounty.length,
        unit: 'exercises',
      },
      {
        title: 'Python Fundamentals Reference',
        detail: 'Every core concept explained with examples, to look up whenever you need it.',
        count: tech.references.fundamentals,
        unit: 'concepts',
      },
      {
        title: 'Objects & the Data Model',
        detail: 'How Python objects really work: classes, special methods and the data model.',
        count: tech.references.objects,
        unit: 'concepts',
      },
      {
        title: 'Python Libraries',
        detail: 'A reference to the Python ecosystem — what each library is for, when to use it, with examples.',
        count: tech.references.libraries,
        unit: 'libraries',
      },
    ],
    facts: [
      { value: n(pythonLevels), label: 'guided levels' },
      { value: n(tech.bugBounty.length), label: 'debugging exercises' },
      { value: n(tech.references.fundamentals + tech.references.objects), label: 'reference concepts' },
      { value: 'Exam Hall', label: 'graded question papers' },
    ],
    includes: ['Real Python in your browser for debugging and the Exam Hall', 'Line-by-line code stepping', 'AI tutor on lesson pages', 'Exam Hall question papers'],
    productSlug: 'python-programming',
    site: 'programming',
    entryPath: '/programming/python-basics',
    featured: true,
    keywords: ['python', 'programming', 'coding', 'beginner', 'algorithms', 'oop', 'debugging'],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    tagline: 'Master the foundations and practical applications of modern AI.',
    summary: 'Machine learning, deep learning, NLP, computer vision and generative AI — built in Python, end to end.',
    overview: [
      'Work through the ideas behind modern AI by building them: classic machine-learning models, neural networks, language and vision systems, and today’s generative AI.',
      'The course finishes where real work does — AI agents, AI APIs, deployment and a capstone AI system.',
    ],
    category: 'technology',
    topic: 'Artificial Intelligence',
    visual: 'ai',
    status: 'available',
    levels: ['Intermediate', 'Advanced'],
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['Machine learning', 'Deep learning', 'NLP', 'Computer vision', 'Generative AI', 'Prompt engineering'],
    audience: [
      'Programmers who want to build with AI, not just use it',
      'Data analysts moving into machine learning',
      'Developers adding AI features to their applications',
    ],
    prerequisites: ['Comfortable Python (the Python Programming course covers it)', 'Basic maths: averages, percentages, simple algebra'],
    modules: [
      ...modulesOf('artificial-intelligence', [
      ['AI Foundations', ['Foundations'], 'What AI can and cannot do, data and features, a first model built by hand, baselines, overfitting and honest evaluation.'],
      ['Machine Learning from Scratch', ['ML from Scratch'], 'k-nearest neighbours, logistic regression, Naive Bayes, decision trees, k-means and regularisation, implemented line by line.'],
      ['Machine Learning with Libraries', ['ML'], 'Decision trees, random forests, logistic regression, SVMs, clustering, cross-validation, feature engineering, PCA, anomaly detection, SHAP explanations and ML pipelines.'],
      ['Evaluating Models', ['Evaluation'], 'Confusion matrices, precision and recall, thresholds, ROC and AUC, cross-validation, calibration and data leakage.'],
      ['Neural Networks from Scratch', ['Neural Networks'], 'Neurons and activations, forward and backward passes, gradient descent, momentum, learning rates, early stopping and regularisation.'],
      ['Deep Learning', ['Deep Learning'], 'Neural networks, TensorFlow, CNNs, transfer learning, RNNs and LSTMs, sequence-to-sequence models, attention and transformers.'],
      ['Text, Tokens and Embeddings', ['Text & Embeddings'], 'Tokenisation, TF-IDF, embeddings, similarity and vector search, attention and sampling, built from first principles.'],
      ['Natural Language Processing', ['NLP'], 'Text preprocessing, word embeddings, sentiment analysis, named-entity recognition, language models, retrieval-augmented generation and question answering.'],
      ['Computer Vision', ['Computer Vision'], 'Image processing, object detection, instance and semantic segmentation, face recognition, GANs, style transfer and 3D vision.'],
      ['Building LLM Applications', ['LLM Apps'], 'Prompts, structured output, tool use, agents, retrieval-augmented generation, evaluation, cost control and caching.'],
      ['Generative AI', ['Generative AI'], 'Prompt engineering, fine-tuning large language models, multimodal AI, vector databases and streaming AI.'],
      ['Responsible AI', ['Responsible AI'], 'Privacy, prompt injection, fairness, model documentation, knowing when to abstain and detecting drift.'],
      ['AI in Production', ['Production'], 'AI agents, workflow automation, AI APIs, model deployment, and a capstone AI system.'],
      ['AI Projects', ['AI Projects'], 'End-to-end builds, from a spam filter and a recommender to a guarded support assistant.'],
      ]),
      clarityModule('ai-clarity',
        'Every idea the course relies on, one at a time: dataset, feature, loss, gradient descent, overfitting, precision and recall, embeddings, context windows and drift — each a short example you can open on its own.'),
    ],
    facts: [
      { value: n(track('artificial-intelligence')), label: 'hands-on lessons' },
      { value: n(conceptClarityCount('ai-clarity')), label: 'Concept Clarity concepts' },
      { value: MODULES, label: 'modules' },
      { value: 'Capstone', label: 'AI system project' },
    ],
    includes: ['Complete, working code in every lesson', 'A challenge in every lesson', 'AI tutor on lesson pages'],
    productSlug: 'artificial-intelligence',
    site: 'programming',
    entryPath: '/programming/artificial-intelligence',
    featured: true,
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'deep learning', 'llm', 'nlp', 'generative', 'prompt'],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    tagline: 'Understand how systems are protected — by building the protections yourself.',
    summary: 'Cryptography, authentication, access control, network security and incident response, as working Python tools.',
    overview: [
      'A defensive, hands-on course: you build the tools security teams rely on — encryption and hashing, login and session systems, access control, audit logging, network monitoring and compliance checks.',
      'Each lesson is a working program you can read, run and extend, ending in a complete security suite.',
    ],
    category: 'technology',
    topic: 'Cybersecurity',
    visual: 'security',
    status: 'available',
    levels: ['Intermediate', 'Advanced'],
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['Cryptography', 'Authentication', 'Access control', 'Network security', 'Secure coding', 'Incident response'],
    audience: [
      'Developers who want to write secure software',
      'Learners starting a path towards a security career',
      'IT staff who want to understand security from the inside',
    ],
    prerequisites: ['Comfortable Python (the Python Programming course covers it)'],
    modules: [
      ...modulesOf('cyber-security', [
      ['Security Foundations', ['Security Foundations'], 'Confidentiality, integrity and availability, risk, threat modelling, defence in depth, least privilege and the attacker mindset.'],
      ['Networking for Security', ['Networking'], 'Addressing and ports, TCP, DNS, HTTP, TLS, segmentation, flow logs and reading traffic for signs of trouble.'],
      ['Operating System Security', ['OS Security'], 'Permissions, accounts and groups, privilege escalation paths, services, logs and practical hardening.'],
      ['Cryptography Foundations', ['Cryptography Foundations'], 'Hashing, password storage, HMAC, randomness, symmetric and public-key encryption and key exchange.'],
      ['Applied Cryptography', ['Cryptography', 'Data Encoding'], 'Classical ciphers, secure password hashing, symmetric encryption, key management and derivation, digital signatures and secure file sharing.'],
      ['Web Application Security', ['Web Security'], 'Security headers, sessions and cookies, broken access control, injection, CSRF, SSRF, file uploads and dependency risk.'],
      ['Authentication & Sessions', ['Authentication'], 'Password strength, login systems, JWT tokens, two-factor authentication, sessions, password-reset workflows and API keys.'],
      ['Access Control & Authorization', ['Access Control', 'Authorization', 'API Security'], 'Brute-force detection, account lockout, IP filtering, role-based access control, permission checks and rate limiting.'],
      ['Secure Input & Data Protection', ['Input Validation', 'Privacy', 'Data Protection', 'Data Discovery'], 'SQL-injection detection, input sanitisation, data masking, privacy filters, backup encryption and sensitive-data discovery.'],
      ['Detection & Response', ['Detection & Response', 'Monitoring', 'Incident Response'], 'Log pipelines, correlation and alerting, triage, timelines, containment and writing the incident report.'],
      ['Network Security', ['Network Security'], 'Port scanning, traffic analysis, TLS connections, DNS checks, DDoS detection, firewall rules, proxies and VPN concepts.'],
      ['Security Assessment', ['Security Assessment', 'Security Testing', 'Maintenance', 'Compliance'], 'Scope and authorisation, discovery in a private lab, CVSS scoring, validating findings, patch management and reporting.'],
      ['Capstone Project', ['Advanced'], 'Bring it all together in a complete security suite.'],
      ]),
      clarityModule('security-clarity',
        'The security vocabulary in isolation: hashing against encryption, salts and work factors, entropy, timing-safe comparison, authentication against authorisation, injection, least privilege and secrets management.'),
    ],
    facts: [
      { value: n(track('cyber-security')), label: 'hands-on lessons' },
      { value: n(conceptClarityCount('security-clarity')), label: 'Concept Clarity concepts' },
      { value: MODULES, label: 'modules' },
      { value: 'Capstone', label: 'security suite project' },
    ],
    includes: ['Complete, working code in every lesson', 'A challenge in every lesson', 'AI tutor on lesson pages'],
    productSlug: 'cybersecurity',
    site: 'programming',
    entryPath: '/programming/cyber-security',
    featured: true,
    keywords: ['cybersecurity', 'security', 'cyber', 'cryptography', 'network', 'encryption', 'authentication'],
  },
  {
    slug: 'data-analysis',
    title: 'Data Analysis',
    tagline: 'Turn raw data into clear, defensible answers.',
    summary: 'Professional analysis with pandas and NumPy — cleaning, statistics, time series, analytics and reporting.',
    overview: [
      'Learn the working analyst’s toolkit: load data from files, databases and APIs, clean and reshape it, test ideas with sound statistics, forecast time series and report the results.',
      'The course ends with the engineering side of analysis — reusable functions, composable pipelines and a production analytics pipeline.',
    ],
    category: 'technology',
    topic: 'Data Analysis',
    visual: 'data',
    status: 'available',
    levels: TECH_LEVELS,
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['pandas', 'NumPy', 'Statistics', 'Time series', 'Data visualisation', 'Reporting'],
    audience: [
      'Anyone who works with spreadsheets and wants more power',
      'Programmers moving into data roles',
      'Students who need analysis for research or projects',
    ],
    prerequisites: ['Comfortable Python (the Python Programming course covers it)'],
    modules: [
      ...modulesOf('data-analysis', [
      ['Data Analysis Foundations', ['Data Foundations'], 'Asking a precise question, measurement scales, reading CSV files, tidy data, averages, spread, distributions, outliers and grouping.'],
      ['SQL for Analysts', ['SQL'], 'Querying and filtering, aggregation, HAVING, joins, subqueries, common table expressions, window functions, dates, NULLs, indexes and table design.'],
      ['Cleaning & Data Quality', ['Cleaning', 'Quality'], 'Profiling a messy file, parsing numbers and dates, normalising categories, validation and quarantine, duplicates, missing data, units and joining sources.'],
      ['Statistics & Inference', ['Statistics', 'EDA'], 'Sampling and bias, the sampling distribution, confidence intervals, significance tests, p-values, effect size, multiple comparisons, correlation and experiment design.'],
      ['Analysis & Communication', ['Analysis', 'Reporting', 'Visualisation'], 'Defining metrics, denominators, growth arithmetic, segmentation, funnels, cohorts, choosing a chart, readable tables, sanity checks and writing the finding.'],
      ['pandas & NumPy', ['Pandas', 'NumPy'], 'Typed DataFrames, vectorisation, precise selection, method chaining, categorical data and conditional logic at scale.'],
      ['Grouping, Reshaping & Merging', ['Grouping', 'Reshaping', 'Combining'], 'Named aggregations, pivot tables, wide-to-long reshaping, MultiIndex analysis and validated merges.'],
      ['Working with Data Sources', ['IO'], 'Parquet, Excel workbooks, nested JSON, SQL databases and resilient API ingestion.'],
      ['Time Series & Forecasting', ['TimeSeries'], 'Resampling, seasonality, lag features, stationarity, exponential smoothing, ARIMA and backtesting.'],
      ['Business Analytics', ['Analytics'], 'Cohort retention, RFM segmentation, clustering and regression diagnostics.'],
      ['Performance & Pipelines', ['Performance', 'Engineering', 'Capstone'], 'Memory optimisation, large files in chunks, composable pipelines and a production analytics pipeline.'],
      ['Analysis Projects', ['Projects'], 'Server logs, surveys, spending statements, sales pipelines, sensor quality, text feedback and a full capstone analysis.'],
      ]),
      clarityModule('data-clarity',
        'One idea per example across the data vocabulary: tidy data, keys, joins and fan-out, mean against median, skew, percentiles, sampling bias, confidence, seasonality and Simpson’s paradox.'),
    ],
    facts: [
      { value: n(track('data-analysis')), label: 'hands-on lessons' },
      { value: n(conceptClarityCount('data-clarity')), label: 'Concept Clarity concepts' },
      { value: MODULES, label: 'modules' },
      { value: 'Capstone', label: 'analytics pipeline' },
    ],
    includes: ['Complete, working code in every lesson', 'A challenge in every lesson', 'AI tutor on lesson pages'],
    productSlug: 'data-analysis',
    site: 'programming',
    entryPath: '/programming/data-analysis',
    keywords: ['data', 'data analysis', 'pandas', 'numpy', 'statistics', 'analytics', 'forecasting', 'excel'],
  },
  {
    slug: 'application-development',
    title: 'Application Development',
    tagline: 'Build complete, real-world applications in Python.',
    summary: 'Files and configuration, desktop apps, REST APIs, databases, networking, automation and full projects.',
    overview: [
      'Go from scripts to software: structure projects, store data in real databases, talk to web APIs, build desktop applications and automate everyday work.',
      'Every lesson is a small, complete application, and the course ends with full projects that combine everything.',
    ],
    category: 'technology',
    topic: 'Application Development',
    visual: 'applications',
    status: 'available',
    levels: ['Intermediate', 'Advanced'],
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['REST APIs', 'Databases', 'Desktop apps', 'Networking', 'Web scraping', 'Automation'],
    audience: [
      'Python learners ready to build complete programs',
      'Developers who want practical application patterns',
      'Anyone automating work with their own tools',
    ],
    prerequisites: ['Comfortable Python (the Python Programming course covers it)'],
    modules: [
      ...modulesOf('applications', [
      ['Application Architecture', ['Architecture'], 'Layers, separating logic from input and output, domain models, dependencies as parameters, configuration, error design, logging and a walking skeleton.'],
      ['HTTP & API Design', ['APIs', 'HTTP', 'JWT', 'Routing', 'Cache', 'Threading'], 'HTTP by hand, resource design, status codes, validation, error envelopes, pagination, idempotency, authentication, rate limiting, versioning and testing a running service.'],
      ['Persistence & Databases', ['Persistence', 'SQLAlchemy', 'CRUD', 'Alembic', 'Builder', 'Backup'], 'Schema constraints, transactions, migrations, the repository pattern, the N+1 problem, concurrent updates, connection pools, caching, backups and restore drills.'],
      ['Testing Applications', ['Testing'], 'What to test first, arrange-act-assert, fakes and mocks, deterministic time and randomness, test data builders, edge cases and regression tests.'],
      ['Reliability & Operations', ['Reliability'], 'Timeouts, retries with backoff and jitter, circuit breakers, graceful degradation, at-least-once delivery, health checks, metrics, background jobs and feature flags.'],
      ['Files & Configuration', ['JSON', 'CSV', 'File', 'INI', 'YAML'], 'Configuration managers, CSV processing, file watching, INI and YAML handling.'],
      ['Desktop Applications', ['Tkinter', 'Menu', 'Buttons', 'Treeview', 'Thread', 'Real-time', 'Player', 'Tray', 'Window'], 'To-do lists, text editors, calculators, database viewers, real-time dashboards, media players and multi-window apps.'],
      ['Networking', ['Socket', 'Network', 'DNS'], 'Socket chat, file transfer, network monitoring and DNS resolution.'],
      ['Web Scraping & Data Collection', ['BeautifulSoup', 'Selenium', 'Scraping', 'Hash', 'ETL'], 'Scrapers, browser automation, data collectors, page monitors and ETL pipelines.'],
      ['Security & Secrets', ['Encrypt', 'Secrets', 'AES'], 'Password and credential managers, API-key storage and file encryption.'],
      ['Automation & Operations', ['Schedule', 'Batch', 'Logging', 'Monitor'], 'Task schedulers, batch processing, log analysis and system monitoring.'],
      ['Complete Projects', ['Management', 'Finance', 'Wiki', 'Collab', 'Integration'], 'A project manager, budget tracker, personal wiki, collaborative notes and a full-stack suite.'],
      ]),
      clarityModule('apps-clarity',
        'What application development is made of: modules and packages, dependencies and pinning, configuration, HTTP verbs and status codes, schemas, transactions, migrations, idempotency, timeouts, logging and tests.'),
    ],
    facts: [
      { value: n(track('applications')), label: 'hands-on lessons' },
      { value: n(conceptClarityCount('apps-clarity')), label: 'Concept Clarity concepts' },
      { value: MODULES, label: 'modules' },
      { value: 'Full-stack', label: 'capstone suite' },
    ],
    includes: ['Complete, working code in every lesson', 'A challenge in every lesson', 'AI tutor on lesson pages'],
    productSlug: 'application-development',
    site: 'programming',
    entryPath: '/programming/applications',
    keywords: ['application', 'app', 'apps', 'software', 'api', 'rest', 'database', 'sql', 'desktop', 'scraping', 'automation'],
  },
  {
    slug: 'user-interface-development',
    title: 'User Interface Development',
    tagline: 'Design and build interfaces people enjoy using.',
    summary: 'Terminal, desktop, web and dashboard interfaces — with accessibility, theming and good architecture.',
    overview: [
      'Build interfaces across the whole spectrum: polished terminal UIs, desktop applications with Tkinter, PyQt and PySimpleGUI, and web and dashboard interfaces with Flask, Dash, Streamlit and Flet.',
      'Then go deeper into what makes interfaces professional — state management, theming, accessibility, internationalisation, performance and testing.',
    ],
    category: 'technology',
    topic: 'UI Development',
    visual: 'interface',
    status: 'available',
    levels: TECH_LEVELS,
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['Desktop UI', 'PyQt', 'Tkinter', 'Dashboards', 'Accessibility', 'Design systems'],
    audience: [
      'Programmers who want their tools to look and feel professional',
      'Developers building internal tools and dashboards',
      'Learners interested in interaction and interface design',
    ],
    prerequisites: ['Comfortable Python (the Python Programming course covers it)'],
    modules: [
      ...modulesOf('user-interface', [
      ['Interface Foundations', ['UI Foundations'], 'Model-view-update, the box model, distributing space, spacing scales, visual hierarchy, colour contrast, type scale, design tokens and dark themes.'],
      ['Interaction & State', ['Interaction'], 'Event loops, UI state machines, validation timing, debounce and throttle, keyboard focus, undo, optimistic updates, disclosure and perceived speed.'],
      ['Structure & Content', ['Structure'], 'Navigation depth, card sorting, content-driven breakpoints, long lists, readable tables, the states every screen has, notifications, microcopy and right-to-left support.'],
      ['Interface Quality', ['Quality'], 'Heuristic audits, accessibility beyond contrast, performance budgets, usability measurement, honest instrumentation, testing interface logic, component APIs and design systems.'],
      ['Terminal Interfaces', ['Terminal UI'], 'Interactive menus, live status dashboards, animated text, data tables and a colour-and-style system.'],
      ['Desktop Apps with Tkinter', ['Tkinter'], 'Widgets, layout, events, canvas drawing, menus, dialogs, text editors, tables and progress bars.'],
      ['Professional Apps with PyQt', ['PyQt*'], 'Windows and layouts, signals and slots, models and views, graphics, threading, styling and multi-document apps.'],
      ['Rapid Interfaces with PySimpleGUI', ['PySimpleGUI*'], 'Layouts, event loops, themes, charts, file handling and pop-ups.'],
      ['Web & Dashboard Interfaces', ['Web UI', 'Dashboards', 'Streamlit', 'Flet'], 'Flask with Jinja2, Plotly Dash, Streamlit and mobile-ready interfaces with Flet.'],
      ['Architecture & Theming', ['Architecture', 'Design'], 'State management, plugin systems and a custom theme engine.'],
      ['Accessibility & Internationalisation', ['UX'], 'Keyboard navigation, accessibility and interfaces in several languages.'],
      ['Performance, Testing & Graphics', ['Performance', 'Testing', 'Graphics', 'Networking'], 'High-performance rendering, UI testing, animation and real-time collaboration.'],
      ['Capstone Project', ['Capstone'], 'A complete, professional application.'],
      ]),
      clarityModule('ui-clarity',
        'Interface ideas on their own: state, props, events, rendering, controlled inputs, layout and responsive design, contrast, focus management, empty states, debouncing, optimistic updates and design tokens.'),
    ],
    facts: [
      { value: n(track('user-interface')), label: 'hands-on lessons' },
      { value: n(conceptClarityCount('ui-clarity')), label: 'Concept Clarity concepts' },
      { value: MODULES, label: 'modules' },
      { value: 'Capstone', label: 'professional application' },
    ],
    includes: ['Complete, working code in every lesson', 'A challenge in every lesson', 'AI tutor on lesson pages'],
    productSlug: 'user-interface-development',
    site: 'programming',
    entryPath: '/programming/user-interface',
    keywords: ['ui', 'ux', 'interface', 'user interface', 'design', 'desktop', 'gui', 'pyqt', 'tkinter', 'dashboard', 'accessibility'],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'HTML, CSS, JavaScript, backends and deployment.',
    summary: 'A full course on building for the web is in preparation.',
    overview: ['This course is being prepared and is not available yet.'],
    category: 'technology',
    topic: 'Web Development',
    visual: 'web',
    status: 'coming-soon',
    levels: [],
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['HTML', 'CSS', 'JavaScript', 'APIs'],
    audience: [],
    prerequisites: [],
    modules: [],
    facts: [],
    includes: [],
    keywords: ['web', 'web development', 'html', 'css', 'javascript', 'frontend', 'backend'],
  },
  {
    slug: 'automation',
    title: 'Automation',
    tagline: 'Scripts and workflows that do the repetitive work for you.',
    summary: 'A dedicated automation course is in preparation.',
    overview: ['This course is being prepared and is not available yet. Some automation topics are already part of Application Development.'],
    category: 'technology',
    topic: 'Automation',
    visual: 'automation',
    status: 'coming-soon',
    levels: [],
    levelKind: 'skill',
    instruction: ['English'],
    skills: ['Scripting', 'Workflows', 'APIs'],
    audience: [],
    prerequisites: [],
    modules: [],
    facts: [],
    includes: [],
    keywords: ['automation', 'scripting', 'workflow', 'bots'],
  },
];

/* ------------------------------------------------------------------------ */
/* Languages                                                                 */
/* ------------------------------------------------------------------------ */

const tr = turkishCatalog.counts;
const en = englishCatalog.counts;
const ku = kurdishCatalog.counts;

const languages: Course[] = [
  {
    slug: 'learn-turkish',
    title: 'Learn Turkish',
    tagline: 'Structured Turkish, from your first words to confident fluency.',
    summary: `Turkish from A1 to C1+ — ${n(tr.lessons)} lessons, ${n(tr.words)} words, grammar, pronunciation and review.`,
    overview: [
      'A complete Turkish course organised by CEFR level, from the alphabet and first conversations to advanced, nuanced Turkish.',
      'Explanations are available in Arabic and Kurdish (Sorani), and spaced-repetition review keeps every word you learn.',
    ],
    category: 'languages',
    topic: 'Languages',
    visual: 'turkish',
    status: 'available',
    levels: turkishCatalog.levels.map((level) => level.code),
    levelKind: 'cefr',
    instruction: ['Arabic', 'Kurdish (Sorani)'],
    skills: ['Vocabulary', 'Grammar', 'Pronunciation', 'Conversation', 'Listening', 'Reading'],
    audience: [
      'Arabic and Kurdish speakers learning Turkish',
      'Beginners starting from zero',
      'Intermediate learners aiming for fluency',
    ],
    prerequisites: ['None — start at A1, or at the level that suits you.'],
    modules: turkishCatalog.levels.map((level) => ({
      title: `${level.code} · ${level.nameEn}`,
      detail: `Lessons, vocabulary and exercises for ${level.nameEn.toLowerCase()} Turkish, with a graded examination.`,
    })),
    facts: [
      { value: n(tr.lessons), label: 'lessons' },
      { value: n(tr.words), label: 'words' },
      { value: n(tr.sentences), label: 'example sentences' },
      { value: n(tr.exercises), label: 'exercises' },
    ],
    includes: [
      `The ${tr.letters}-letter alphabet with pronunciation`,
      `${n(tr.syllables)} syllables for pronunciation practice`,
      `${n(tr.arabicOrigin)} words traced to their Arabic origins`,
      'Spaced-repetition review',
      'A graded examination at every level',
    ],
    productSlug: 'turkishpath',
    site: 'turkish',
    entryPath: '/turkish',
    featured: true,
    keywords: ['turkish', 'türkçe', 'turkey', 'language', 'a1', 'cefr', 'arabic', 'kurdish'],
  },
  {
    slug: 'learn-english',
    title: 'Learn English',
    tagline: 'Clear, confident English — for study, work and everyday life.',
    summary: `English from A1 to C1+ — ${n(en.lessons)} lessons, ${n(en.words)} words with pronunciation, ${n(en.grammar)} grammar points.`,
    overview: [
      'A structured English course from your first words to precise, fluent writing and speech, with grammar built level by level.',
      'Vocabulary comes with pronunciation, and reading, listening and speaking practice and spaced-repetition review help it stay.',
    ],
    category: 'languages',
    topic: 'Languages',
    visual: 'english',
    status: 'available',
    levels: englishCatalog.levels.map((level) => level.code),
    levelKind: 'cefr',
    instruction: ['English'],
    skills: ['Vocabulary', 'Grammar', 'Pronunciation', 'Reading', 'Listening', 'Speaking'],
    audience: [
      'Beginners building a solid foundation',
      'Intermediate learners who want to sound natural',
      'Advanced learners polishing precision',
    ],
    prerequisites: ['None — start at A1, or at the level that suits you.'],
    modules: englishCatalog.levels.map((level) => ({
      title: `${level.code} · ${level.name}`,
      detail: `${level.lessons.length} lessons and ${n(level.words)} new words, with a graded examination.`,
      count: level.lessons.length,
      unit: 'lessons',
    })),
    facts: [
      { value: n(en.lessons), label: 'lessons' },
      { value: n(en.words), label: 'words with pronunciation' },
      { value: n(en.grammar), label: 'grammar points' },
      { value: n(en.exercises), label: 'exercises' },
    ],
    includes: [
      `The ${en.sounds} sounds of English`,
      `${n(en.verbs)} irregular verbs`,
      'Reading practice',
      'Spaced-repetition review',
      'A graded examination at every level',
    ],
    productSlug: 'englishpath',
    site: 'english',
    entryPath: '/english',
    featured: true,
    keywords: ['english', 'language', 'grammar', 'ielts', 'a1', 'cefr', 'vocabulary'],
  },
  {
    slug: 'learn-kurdish',
    title: 'Learn Kurdish',
    tagline: 'Sorani Kurdish for Arabic speakers, step by step.',
    summary: `Sorani Kurdish taught in Arabic — the alphabet, ${n(ku.words)} words, grammar, numbers and listening.`,
    overview: [
      'A Sorani Kurdish course designed for Arabic speakers, with the whole interface in Arabic.',
      'Learn the alphabet, build vocabulary, master grammar and numbers, and train your ear with pronunciation audio, interactive exercises and games.',
    ],
    category: 'languages',
    topic: 'Languages',
    visual: 'kurdish',
    status: 'available',
    levels: ['Alphabet', 'Vocabulary', 'Grammar', 'Numbers', 'Listening'],
    levelKind: 'topics',
    instruction: ['Arabic'],
    skills: ['Alphabet', 'Vocabulary', 'Grammar', 'Numbers', 'Listening'],
    audience: [
      'Arabic speakers learning Sorani Kurdish',
      'Complete beginners, starting with the alphabet',
      'Learners who want to understand spoken Kurdish',
    ],
    prerequisites: ['Reading Arabic — the course is taught in Arabic.'],
    modules: [
      { title: 'The Alphabet', detail: 'Every letter of the Sorani alphabet, with examples and pronunciation.', count: ku.letters, unit: 'letters' },
      { title: 'Vocabulary', detail: 'Everyday words by theme, with pronunciation audio.', count: ku.words, unit: 'words' },
      { title: 'Grammar', detail: 'Pronouns, verbs, sentence building and more, topic by topic.', count: ku.grammarTopics, unit: 'topics' },
      { title: 'Numbers', detail: 'Counting, dates, prices and time, with practice games.', count: ku.numberTopics, unit: 'topics' },
      { title: 'Listening', detail: 'Listening activities that train your ear for spoken Kurdish.', count: ku.listening, unit: 'activities' },
      { title: 'Exercises', detail: 'Interactive exercises across every section.', count: ku.exercises, unit: 'exercises' },
    ],
    facts: [
      { value: n(ku.letters), label: 'letters' },
      { value: n(ku.words), label: 'words' },
      { value: n(ku.grammarTopics), label: 'grammar topics' },
      { value: n(ku.exercises), label: 'exercises' },
    ],
    includes: ['Pronunciation audio', 'Interactive exercises and games', 'Graded examinations'],
    productSlug: 'kurdishpath',
    site: 'kurdish',
    entryPath: '/kurdish',
    featured: true,
    keywords: ['kurdish', 'sorani', 'kurdistan', 'language', 'arabic'],
  },
  ...(
    [
      ['learn-arabic', 'Learn Arabic', 'arabic', 'Arabic'],
      ['learn-german', 'Learn German', 'german', 'German'],
      ['learn-spanish', 'Learn Spanish', 'spanish', 'Spanish'],
    ] as const
  ).map(([slug, title, visual, language]): Course => ({
    slug,
    title,
    tagline: `A structured ${language} course.`,
    summary: `A ${language} course is in preparation.`,
    overview: ['This course is being prepared and is not available yet.'],
    category: 'languages',
    topic: 'Languages',
    visual,
    status: 'coming-soon',
    levels: [],
    levelKind: 'cefr',
    instruction: [],
    skills: [],
    audience: [],
    prerequisites: [],
    modules: [],
    facts: [],
    includes: [],
    keywords: [language.toLowerCase(), 'language'],
  })),
];


/**
 * The roadmap: subjects OS Academy has announced and is not yet teaching.
 *
 * Every one of these is `status: 'coming-soon'` and has NO productSlug, which
 * is what makes it unbuyable — there is no product behind it, so there is no
 * checkout to reach. The catalogue offers the waitlist instead.
 *
 * They carry a description and nothing more. No level range, no module list,
 * no lesson counts: that material does not exist, and a card claiming it would
 * be describing a course nobody has written.
 */
const ROADMAP: Array<[CourseCategory, string, string, string, string, string[]]> = [
  // ---- technology ----------------------------------------------------------
  ['technology', 'mobile-app-development', 'Mobile App Development', 'Mobile Development',
    'Building applications for phones and tablets.', ['mobile', 'android', 'ios', 'apps']],
  ['technology', 'cloud-computing', 'Cloud Computing', 'Cloud',
    'Running and scaling software on cloud infrastructure.', ['cloud', 'aws', 'azure', 'infrastructure']],
  ['technology', 'devops', 'DevOps', 'DevOps',
    'Automating the path from code to running service.', ['devops', 'ci', 'cd', 'deployment']],
  ['technology', 'software-engineering', 'Software Engineering', 'Software Engineering',
    'Designing, building and maintaining software as a discipline.', ['software engineering', 'architecture', 'craft']],
  ['technology', 'database-engineering', 'Database Engineering', 'Databases',
    'Designing, querying and operating databases.', ['database', 'sql', 'data modelling']],
  ['technology', 'network-engineering', 'Network Engineering', 'Networking',
    'Designing and operating the networks systems run on.', ['network', 'routing', 'infrastructure']],
  ['technology', 'operating-systems', 'Operating Systems', 'Operating Systems',
    'How an operating system manages memory, processes and files.', ['operating systems', 'linux', 'kernel']],
  ['technology', 'algorithms-and-data-structures', 'Algorithms & Data Structures', 'Algorithms',
    'The structures and methods behind efficient programs.', ['algorithms', 'data structures', 'complexity']],
  ['technology', 'computer-networks', 'Computer Networks', 'Networking',
    'How machines talk to each other, protocol by protocol.', ['computer networks', 'tcp', 'protocols']],

  // ---- engineering ---------------------------------------------------------
  ['engineering', 'engineering', 'Engineering', 'Engineering',
    'Engineering thinking: systems, mathematics, design and technical problem solving.',
    ['engineering', 'systems', 'design', 'mathematics']],
  ['engineering', 'electrical-engineering', 'Electrical Engineering', 'Electrical Engineering',
    'Circuits, power and electrical systems.', ['electrical', 'circuits', 'power']],
  ['engineering', 'electronics', 'Electronics', 'Electronics',
    'Components, circuits and the boards built from them.', ['electronics', 'circuits', 'components']],
  ['engineering', 'mechanical-engineering', 'Mechanical Engineering', 'Mechanical Engineering',
    'Mechanics, materials and machines.', ['mechanical', 'mechanics', 'materials']],
  ['engineering', 'robotics', 'Robotics', 'Robotics',
    'Machines that sense, decide and move.', ['robotics', 'control', 'automation']],
  ['engineering', 'embedded-systems', 'Embedded Systems', 'Embedded Systems',
    'Software written for the hardware it runs on.', ['embedded', 'firmware', 'microcontroller']],
  ['engineering', 'internet-of-things', 'Internet of Things', 'Internet of Things',
    'Connected devices, and the systems that collect from them.', ['iot', 'devices', 'sensors']],
  ['engineering', 'computer-engineering', 'Computer Engineering', 'Computer Engineering',
    'Where computer hardware and software meet.', ['computer engineering', 'hardware', 'architecture']],
  ['engineering', 'systems-engineering', 'Systems Engineering', 'Systems Engineering',
    'Designing whole systems, and the parts that must fit together.', ['systems engineering', 'requirements']],
  ['engineering', 'industrial-engineering', 'Industrial Engineering', 'Industrial Engineering',
    'Processes, operations and making work more efficient.', ['industrial', 'operations', 'process']],

  // ---- design --------------------------------------------------------------
  ['design', 'ux-ui-design', 'UX/UI Design', 'UX & UI Design',
    'Designing interfaces around what people are trying to do.', ['ux', 'ui', 'design', 'usability']],
  ['design', 'product-design', 'Product Design', 'Product Design',
    'Taking a product from a problem to something people use.', ['product design', 'product', 'prototyping']],
  ['design', 'graphic-design', 'Graphic Design', 'Graphic Design',
    'Composition, type and colour in visual communication.', ['graphic design', 'typography', 'layout']],
  ['design', '3d-design', '3D Design', '3D Design',
    'Modelling, texturing and rendering in three dimensions.', ['3d', 'modelling', 'rendering']],
  ['design', 'game-development', 'Game Development', 'Game Development',
    'Building games: mechanics, engines and interaction.', ['game development', 'games', 'engine']],

  // ---- business ------------------------------------------------------------
  ['business', 'business-analytics', 'Business Analytics', 'Business Analytics',
    'Reading business data and deciding what it means.', ['business analytics', 'analytics', 'reporting']],
  ['business', 'project-management', 'Project Management', 'Project Management',
    'Planning work, tracking it and delivering it.', ['project management', 'planning', 'delivery']],
  ['business', 'entrepreneurship', 'Entrepreneurship', 'Entrepreneurship',
    'Starting something, and the work of keeping it running.', ['entrepreneurship', 'startup', 'business']],
  ['business', 'digital-marketing', 'Digital Marketing', 'Digital Marketing',
    'Reaching an audience online and measuring whether it worked.', ['digital marketing', 'marketing', 'seo']],
  ['business', 'technical-writing', 'Technical Writing', 'Technical Writing',
    'Explaining technical work so that somebody else can act on it.', ['technical writing', 'documentation']],
  ['business', 'research-skills', 'Research Skills', 'Research Skills',
    'Finding sources, judging them and building an argument.', ['research', 'sources', 'method']],
];

/** The languages the academy has announced but does not teach yet. */
const ROADMAP_LANGUAGES: Array<[string, string]> = [
  ['learn-persian', 'Persian'],
  ['learn-french', 'French'],
  ['learn-italian', 'Italian'],
  ['learn-russian', 'Russian'],
  ['learn-japanese', 'Japanese'],
  ['learn-korean', 'Korean'],
  ['learn-chinese', 'Chinese'],
  ['learn-portuguese', 'Portuguese'],
];

/** One announced course, with nothing in it that has not been written yet. */
function announced(
  category: CourseCategory, slug: string, title: string, topic: string,
  summary: string, keywords: string[], visual: CourseVisual = 'planned',
  levelKind: Course['levelKind'] = 'skill',
): Course {
  return {
    slug,
    title,
    tagline: summary,
    summary,
    overview: ['This course is being prepared and is not available yet.'],
    category,
    topic,
    visual,
    status: 'coming-soon',
    levels: [],
    levelKind,
    instruction: [],
    skills: [],
    audience: [],
    prerequisites: [],
    modules: [],
    facts: [],
    includes: [],
    keywords,
  };
}

export const ROADMAP_COURSES: Course[] = [
  ...ROADMAP.map(([category, slug, title, topic, summary, keywords]) =>
    announced(category, slug, title, topic, summary, keywords)),
  ...ROADMAP_LANGUAGES.map(([slug, language]) => announced(
    'languages', slug, `Learn ${language}`, 'Languages',
    `A ${language} course is in preparation.`, [language.toLowerCase(), 'language'],
    'planned', 'cefr')),
];

export const COURSES: Course[] = [...technology, ...languages, ...ROADMAP_COURSES].map((course) => ({
  ...course,
  facts: course.facts.map((fact) => (fact.value === MODULES ? { ...fact, value: String(course.modules.length) } : fact)),
}));
export const COURSE_BY_SLUG: Record<string, Course> = Object.fromEntries(COURSES.map((c) => [c.slug, c]));

export const AVAILABLE = COURSES.filter((c) => c.status === 'available');
export const TECHNOLOGY_COURSES = COURSES.filter((c) => c.category === 'technology');
export const LANGUAGE_COURSES = COURSES.filter((c) => c.category === 'languages');

/**
 * The courses one product's enrollment opens, for display.
 *
 * A product that a course names directly opens that course. A product no
 * course names is a bundle over its whole learning environment — the
 * Technology Complete Bundle over the six technology courses — so it opens
 * every available course there. That is derived from the catalogue's own
 * data, not a list of six written down somewhere, so a seventh technology
 * course joins the bundle by existing.
 *
 * The SERVER is authoritative about this: `Product.courses` on the commerce
 * API is what decides access and what My Learning renders. This helper is for
 * places that only need to name them, and it agrees with the server because
 * both follow the same rule.
 */
export function coursesOfProduct(slug: string): Course[] {
  const named = AVAILABLE.filter((c) => c.productSlug === slug);
  if (named.length > 0) return named;
  const site = PRODUCT_SITE[slug];
  return site ? AVAILABLE.filter((c) => c.site === site) : [];
}

/** The learning environment each product belongs to. */
const PRODUCT_SITE: Record<string, PlatformId> = {
  aigopath: 'programming',
  turkishpath: 'turkish',
  englishpath: 'english',
  kurdishpath: 'kurdish',
};

/** The public course for a legacy product URL (/courses/englishpath). */
export const COURSE_FOR_PRODUCT: Record<string, string> = {
  turkishpath: 'learn-turkish',
  englishpath: 'learn-english',
  kurdishpath: 'learn-kurdish',
};

/**
 * How a product is presented to learners at checkout and in their purchase
 * history: its public name, what it opens, and the page describing it. The
 * price always comes from the server; a product this file does not know keeps
 * the server's own title.
 */
export function productListing(product: { slug: string; site: PlatformId; title: string; description: string }) {
  const courses = coursesOfProduct(product.slug);
  if (courses.length === 0) return { title: product.title, description: product.description, page: '/courses' };
  if (courses.length > 1) {
    return {
      title: `${AREA_LABEL[product.site]} — full access`,
      description: `Opens all ${courses.length}: ${courses.map((c) => c.title).join(', ')}.`,
      page: `/courses?category=${courses[0].category}`,
    };
  }
  const [course] = courses;
  return { title: `${course.title} — full course`, description: course.summary, page: `/courses/${course.slug}` };
}

/** Where a learner is shown what a site's course includes, and how to enroll in it. */
export const SITE_COURSE_PAGE: Record<PlatformId, string> = {
  programming: '/courses?category=technology',
  turkish: '/courses/learn-turkish',
  english: '/courses/learn-english',
  kurdish: '/courses/learn-kurdish',
};

/** How a learning environment is named to learners (menus, sign-in, My Learning). */
export const AREA_LABEL: Record<PlatformId, string> = {
  programming: 'Technology',
  turkish: 'Turkish course',
  english: 'English course',
  kurdish: 'Kurdish course',
};
