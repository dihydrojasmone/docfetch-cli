import { clearCache } from '../utils/cache.js';

export async function clearCacheCommand() {
  try {
    await clearCache();
    console.log('Cache cleared successfully.');
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
