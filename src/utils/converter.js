import TurndownService from 'turndown';

const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
});

// Preserve code blocks with language hints
turndown.addRule('fencedCodeBlock', {
  filter(node) {
    return node.nodeName === 'PRE' && node.querySelector('code');
  },
  replacement(content, node) {
    const code = node.querySelector('code');
    const lang = (code.className.match(/language-(\S+)/) || [])[1] || '';
    const text = code.textContent.trim();
    return `\n\n\`\`\`${lang}\n${text}\n\`\`\`\n\n`;
  },
});

export function htmlToMarkdown(html) {
  return turndown.turndown(html);
}
