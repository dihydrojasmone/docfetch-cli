import { load } from 'cheerio';

export function extractContent(html) {
  const $ = load(html);

  // Remove noise elements
  $('script, style, nav, footer, header, aside, .sidebar, .nav').remove();

  // Prefer <main>, then <article>, then fall back to <body>
  const main = $('main').html() || $('article').html() || $('body').html();

  if (!main) {
    throw new Error('Could not extract content from the page');
  }

  return main;
}
