const builders = {
  js: (topic) => {
    // "array.map" → "Array/map", "promise.all" → "Promise/all", "map" → "Map"
    const parts = topic.split('.');
    const path = parts
      .map((p, i) => i === 0 ? p.charAt(0).toUpperCase() + p.slice(1) : p)
      .join('/');
    return `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/${path}`;
  },

  python: (topic) => {
    // "itertools" → library/itertools, "os.path" → library/os.path
    return `https://docs.python.org/3/library/${topic.toLowerCase()}.html`;
  },
};

const SUPPORTED_LANGUAGES = Object.keys(builders);

export function resolveUrl(args) {
  // Raw URL — pass through as-is
  if (args.length === 1 && /^https?:\/\//.test(args[0])) {
    return args[0];
  }

  if (args.length < 2) {
    throw new Error(
      `Expected a full URL or a shorthand like: docfetch fetch js array.map\n` +
      `Supported languages: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
  }

  const [language, ...rest] = args;
  const topic = rest.join('.');
  const lang = language.toLowerCase();
  const builder = builders[lang];

  if (!builder) {
    throw new Error(
      `Unknown language "${language}". Supported: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
  }

  const url = builder(topic);
  console.log(`[alias] ${language} ${rest.join(' ')} → ${url}\n`);
  return url;
}
