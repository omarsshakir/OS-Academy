// Not kurdish/data/: a folder named like the /kurdish page would make GitHub
// Pages redirect that page's address to the folder.
const DATA_ROOT = `${import.meta.env.BASE_URL}course-files/kurdish/data/`;

const cache = new Map();

async function fetchJson(path) {
  if (cache.has(path)) return cache.get(path);
  const promise = fetch(path).then((res) => {
    if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
    return res.json();
  });
  cache.set(path, promise);
  try {
    return await promise;
  } catch (err) {
    cache.delete(path);
    throw err;
  }
}

export const contentService = {
  getAlphabet: () => fetchJson(DATA_ROOT + "alphabet.json"),
  getVocabulary: () => fetchJson(DATA_ROOT + "vocabulary.json"),
  getGrammarTopics: () => fetchJson(DATA_ROOT + "grammar/topics.json"),
  getGrammarTopic: (id) => fetchJson(`${DATA_ROOT}grammar/${id}.json`),
  getListening: (group) => fetchJson(`${DATA_ROOT}listening/${group}.json`),
  getNumbersCore: () => fetchJson(DATA_ROOT + "numbers/core-numbers.json"),
  getNumbersTopics: () => fetchJson(DATA_ROOT + "numbers/topics.json"),
  getNumbersTopic: (id) => fetchJson(`${DATA_ROOT}numbers/${id}.json`),
  getNumbersGame: (id) => fetchJson(`${DATA_ROOT}numbers/${id}.json`),
};
