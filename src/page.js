// Renders a text page from src/content/pages.js. The page key comes from
// <body data-page="…">.
import './styles.css';
import { mountLayout } from './layout.js';
import { initAnalytics } from './analytics.js';
import { t, lang } from './i18n.js';
import { h, url } from './dom.js';
import { PAGES } from './content/pages.js';
import { mailChip } from './mailchip.js';
import { CONTACT_EMAIL, FUNDING } from './config.js';

mountLayout();
initAnalytics();

const key = document.body.dataset.page;
const main = document.getElementById('main');

const href = (u) => (/^(https?:|mailto:)/.test(u) ? u : url(u));
const link = (p) => h('a', { href: href(p.href), rel: /^https?:/.test(p.href) ? 'noopener' : null }, p.text);

function block(b) {
  switch (b.type) {
    case 'h3': return h('h3', {}, b.text);
    case 'ul': return h('ul', {}, b.items.map((i) => h('li', {}, i)));
    case 'ol': return h('ol', {}, b.items.map((i) => h('li', {}, i)));
    case 'links': return h('ul', { class: 'link-list' }, b.items.map((i) => h('li', {}, link(i), h('span', { 'aria-hidden': 'true' }, ' ↗'))));
    case 'funding': {
      const f = FUNDING[b.key];
      return h('p', { class: 'funding-line' },
        f.image ? h('img', { src: url(f.image), alt: '' }) : null,
        h('span', {}, f.text[lang()] || f.text.pt));
    }
    default:
      return h('p', {}, b.parts ? b.parts.map((p) => (typeof p === 'string' ? p : link(p))) : b.text);
  }
}

function render() {
  const page = PAGES[key]?.[lang()] || PAGES[key]?.pt;
  if (!page) return;
  document.title = `${page.title} | ${t('brand.name')}`;
  const toc = page.sections.length > 3
    ? h('nav', { class: 'toc', 'aria-label': t('page.toc') },
      h('span', { class: 'sheet-label' }, t('page.toc')),
      h('ol', {}, page.sections.map((s) => h('li', {}, h('a', { href: `#${s.id}` }, s.title)))))
    : null;

  main.replaceChildren(h('div', { class: 'wrap text-page' },
    h('div', { class: 'page-head' },
      h('h1', {}, page.title),
      h('p', { class: 'lead' }, page.intro)),
    toc,
    page.sections.map((s) => h('section', { id: s.id, class: 'text-section' },
      h('h2', {}, s.title),
      s.blocks.map(block))),
    key === 'dia-a-dia'
      ? h('p', { class: 'next-link' }, h('a', { href: url('conhecer.html'), 'data-track': 'daily_to_know' }, t('page.moreQuestions')), h('span', { 'aria-hidden': 'true' }, ' →'))
      : null,
    // One "write to us" box, only on the Q&A page. "O dia a dia" already ends with
    // a link to that page, and every section of "Envolve-te" has its own email.
    key === 'conhecer' ? h('aside', { class: 'write-us' },
      h('h2', {}, t('families.write.t')),
      h('p', {}, t('page.writeQuestion')),
      mailChip(CONTACT_EMAIL, `email_${key}`)) : null));

  // Jump to the section in the address (e.g. conhecer.html#chuva) after rendering.
  if (window.location.hash) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
}

render();
document.addEventListener('langchange', render);
