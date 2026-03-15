import { marked } from 'marked';
import { markedTerminal } from 'marked-terminal';

marked.use(markedTerminal());

export function renderMarkdown(markdown) {
  return marked.parse(markdown);
}
