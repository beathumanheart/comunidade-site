// A small Markdown renderer for the members' wiki. It builds DOM nodes with h(),
// never innerHTML, so whatever a member types stays text.
// Supports: # headings, paragraphs, - and 1. lists, > notes, ``` code blocks,
// | tables |, **bold**, *italic*, `code`, [links](https://…) and
// [links to another wiki page](wiki:page-slug).
import { h } from './dom.js';
import { safeUrl } from './posts.js';

const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)\s]+\))|(\*[^*\s][^*]*\*)/g;

function inline(text, openWiki) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const s = m[0];
    if (m[1]) out.push(h('code', {}, s.slice(1, -1)));
    else if (m[2]) out.push(h('strong', {}, inline(s.slice(2, -2), openWiki)));
    else if (m[4]) out.push(h('em', {}, inline(s.slice(1, -1), openWiki)));
    else {
      const [, label, href] = s.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (href.startsWith('wiki:')) {
        const slug = href.slice(5);
        out.push(h('a', { href: `#wiki/${slug}`, onclick: (e) => { e.preventDefault(); openWiki(slug); } }, inline(label, openWiki)));
      } else {
        const safe = safeUrl(href);
        out.push(safe ? h('a', { href: safe, target: '_blank', rel: 'noopener' }, inline(label, openWiki)) : label);
      }
    }
    last = m.index + s.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

export function renderMarkdown(source, openWiki = () => {}) {
  const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  const isBreak = (l) => /^(#{1,4}\s|```|\s*[-*]\s|\s*\d+\.\s|>|\|)/.test(l) || !l.trim();

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }

    if (line.startsWith('```')) {
      const code = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) { code.push(lines[i]); i += 1; }
      i += 1;
      blocks.push(h('pre', {}, h('code', {}, code.join('\n'))));
      continue;
    }

    const head = line.match(/^(#{1,4})\s+(.*)$/);
    if (head) {
      blocks.push(h(`h${Math.min(head[1].length + 1, 5)}`, {}, inline(head[2], openWiki)));
      i += 1;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        if (!/^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i])) rows.push(cells(lines[i]));
        i += 1;
      }
      const [first, ...rest] = rows;
      blocks.push(h('div', { class: 'wiki-table' }, h('table', {},
        h('thead', {}, h('tr', {}, first.map((c) => h('th', { scope: 'col' }, inline(c, openWiki))))),
        h('tbody', {}, rest.map((r) => h('tr', {}, r.map((c) => h('td', {}, inline(c, openWiki)))))))));
      continue;
    }

    const list = line.match(/^\s*([-*]|\d+\.)\s+/);
    if (list) {
      const ordered = /\d/.test(list[1]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (m && /\d/.test(m[1]) === ordered) { items.push(m[2]); i += 1; continue; }
        // A continuation line (indented, not a new block) joins the previous item.
        if (items.length && /^\s{2,}\S/.test(lines[i]) && !isBreak(lines[i].trim())) { items[items.length - 1] += ` ${lines[i].trim()}`; i += 1; continue; }
        break;
      }
      blocks.push(h(ordered ? 'ol' : 'ul', {}, items.map((it) => h('li', {}, inline(it, openWiki)))));
      continue;
    }

    if (line.startsWith('>')) {
      const quote = [];
      while (i < lines.length && lines[i].startsWith('>')) { quote.push(lines[i].replace(/^>\s?/, '')); i += 1; }
      blocks.push(h('aside', { class: 'wiki-note' }, inline(quote.join(' '), openWiki)));
      continue;
    }

    const para = [line.trim()];
    i += 1;
    while (i < lines.length && !isBreak(lines[i])) { para.push(lines[i].trim()); i += 1; }
    blocks.push(h('p', {}, inline(para.join(' '), openWiki)));
  }
  return blocks;
}
