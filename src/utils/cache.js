import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const CACHE_DIR = path.join(os.homedir(), '.docfetch');

export function urlToCachePath(url) {
  const parsed = new URL(url);
  // Strip trailing slash, combine host + pathname into a file path
  const segments = path.join(parsed.hostname, parsed.pathname.replace(/\/$/, ''));
  return path.join(CACHE_DIR, segments + '.md');
}

export async function readCache(filePath) {
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch {
    return null;
  }
}

export async function writeCache(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf-8');
}

export async function listCachedFiles() {
  const files = [];

  async function scan(dir) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await scan(fullPath);
      } else if (entry.name.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  }

  await scan(CACHE_DIR);
  return files;
}

export function cachePathToLabel(filePath) {
  // ~/.docfetch/developer.mozilla.org/en-US/.../Array/map.md → developer.mozilla.org › en-US › ... › Array › map
  const relative = path.relative(CACHE_DIR, filePath);
  return relative.replace(/\.md$/, '').split(path.sep).join(' › ');
}

export async function clearCache() {
  await fs.rm(CACHE_DIR, { recursive: true, force: true });
}
