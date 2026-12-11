// Markdown bodies (case pages, speaker bios, client descriptions) are rendered with
// markdown-it, raw HTML allowed: the content was migrated from Webflow rich text and
// contains <figure> embeds.
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true });

export const renderMarkdown = (body = ''): string => md.render(body);
