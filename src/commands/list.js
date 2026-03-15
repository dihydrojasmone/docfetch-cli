import { select } from '@inquirer/prompts';
import { listCachedFiles, cachePathToLabel, readCache } from '../utils/cache.js';
import { renderMarkdown } from '../utils/renderer.js';

export async function listCommand() {
  try {
    const files = await listCachedFiles();

    if (files.length === 0) {
      console.log('Your offline library is empty. Fetch some docs first!');
      return;
    }

    const answer = await select({
      message: 'Select a cached doc to read:',
      choices: files.map((filePath) => ({
        name: cachePathToLabel(filePath),
        value: filePath,
      })),
    });

    const markdown = await readCache(answer);
    const output = renderMarkdown(markdown);
    console.log(output);
  } catch (err) {
    if (err.name === 'ExitPromptError') {
      return;
    }
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
