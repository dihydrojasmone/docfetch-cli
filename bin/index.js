#!/usr/bin/env node

import { program } from 'commander';
import { fetchCommand } from '../src/commands/fetch.js';
import { clearCacheCommand } from '../src/commands/clearCache.js';
import { listCommand } from '../src/commands/list.js';

program
  .name('docfetch')
  .description('Fetch and read software documentation in your terminal')
  .version('1.0.0');

program
  .command('fetch')
  .description('Fetch a documentation page by URL or shorthand (e.g. js array.map, python itertools)')
  .argument('<args...>', 'a URL or <language> <topic>')
  .action(fetchCommand);

program
  .command('list')
  .description('Browse and read your cached offline documentation')
  .action(listCommand);

program
  .command('clear-cache')
  .description('Delete all cached documentation from ~/.docfetch/')
  .action(clearCacheCommand);

program.parse();
