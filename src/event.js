import './styles.css';
import { mountLayout } from './layout.js';
import { initAnalytics } from './analytics.js';
import { t, lang, formatRange } from './i18n.js';
import { h, paragraphs, url } from './dom.js';
import { loadOne, text, eventStatus, isTranslated, safeUrl } from './posts.js';
import { CONTACT_EMAIL, EVENTS_EMAIL, FUNDING, PLACES } from './config.js';

mountLayout();
initAnalytics();

const id = new URLSearchParams(window.location.search).get('id');
let post = null;

function placeName(p) {
  if (p.place && PLACES[p.place]) return `${PLACES[p.place].name}, ${PLACES[p.place].area}`;
  return p.place_other || '';
}

function render() {
  const main = document.getElementById('main');
  if (!post) {
    main.replaceChildren(h('div', { class: 'wrap prose-page' },
      h('h1', { class: 'h-section' }, t('event.notfound')),
      h('a', { href: url('agenda.html') }, t('event.back'))));
    return;
  }
  document.title = `${text(post, 'title')} | ${t('brand.name')}`;
  const s = eventStatus(post);
  const img = safeUrl(post.image_url || '');
  const signup = safeUrl(post.signup_url || '');
  const fund = FUNDING[post.funding];

  const facts = post.kind === 'event' ? h('aside', { class: 'facts-card', 'aria-label': t('event.when') },
    h('div', { class: 'when' }, formatRange(post.starts_on, post.ends_on)),
    h('dl', {},
      placeName(post) ? [h('dt', {}, t('event.where')), h('dd', {}, placeName(post))] : null,
      text(post, 'audience') ? [h('dt', {}, t('event.for')), h('dd', {}, text(post, 'audience'))] : null,
      text(post, 'price') ? [h('dt', {}, t('event.price')), h('dd', {}, text(post, 'price'))] : null),
    s === 'open' && signup ? h('a', { class: 'btn btn-peach', href: signup, rel: 'noopener', 'data-track': 'event_signup' }, t('event.signup')) : null,
    s === 'done' ? h('a', { class: 'btn btn-peach', href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(text(post, 'title'))}`, 'data-track': 'event_notify' }, t('event.notify')) : null,
    h('div', { class: 'muted', style: 'font-size:16px' }, `${t('event.questions')}: `, h('a', { href: `mailto:${EVENTS_EMAIL}` }, EVENTS_EMAIL)))
    : null;

  main.replaceChildren(...[
    s === 'done' ? h('div', { class: 'status-bar', role: 'status' }, h('div', { class: 'wrap' }, h('span', {}, t('event.finished')))) : null,
    h('div', { class: 'wrap' },
      h('nav', { class: 'crumbs', 'aria-label': 'breadcrumbs' }, h('a', { href: url('') }, t('brand.name')), ' / ', h('a', { href: url('agenda.html') }, t('agenda.title'))),
      h('div', { class: 'event-layout' },
        h('article', { class: 'event-main' },
          h('span', { class: 'sheet-label' }, post.kind === 'event' ? `${t('kind.event')} · ${t(`status.${s}`)}` : `${t('kind.story')}${post.starts_on ? ` · ${formatRange(post.starts_on)}` : ''}`),
          h('h1', {}, text(post, 'title')),
          isTranslated(post) ? null : h('p', { class: 'lang-note' }, t('event.missingLang')),
          text(post, 'summary') ? h('p', { class: 'lead' }, text(post, 'summary')) : null,
          img ? h('figure', { class: 'event-image', style: 'margin:0' }, h('img', { src: img, alt: text(post, 'image_alt') || '' })) : null,
          h('div', { class: 'prose' }, paragraphs(text(post, 'body')))),
        facts)),
    fund ? h('section', { class: 'funding-block', 'aria-label': 'Financiamento' }, h('div', { class: 'wrap' },
      fund.image ? h('img', { src: `${import.meta.env.BASE_URL}${fund.image}`, alt: '' }) : null,
      h('span', {}, fund.text[lang()] || fund.text.pt))) : null,
  ].filter(Boolean));
}

(async () => {
  try { post = id ? await loadOne(id) : null; } catch (e) { post = null; }
  render();
})();
document.addEventListener('langchange', render);
