import { fetchPage } from '../utils/fetcher.js';
import { extractContent } from '../utils/parser.js';
import { htmlToMarkdown } from '../utils/converter.js';
import { renderMarkdown } from '../utils/renderer.js';
import { urlToCachePath, readCache, writeCache } from '../utils/cache.js';
import { resolveUrl } from '../utils/urlBuilder.js';

export async function fetchCommand(args) {
  try {
    const url = resolveUrl(args);
    const cachePath = urlToCachePath(url);
    let markdown = await readCache(cachePath);

    if (markdown) {
      console.log('[cache] Loaded from local cache\n');
    } else {
      const html = await fetchPage(url);
      const content = extractContent(html);
      markdown = htmlToMarkdown(content);
      await writeCache(cachePath, markdown);
      console.log('[fetch] Fetched and cached\n');
    }

    const output = renderMarkdown(markdown);
    console.log(output);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
