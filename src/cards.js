// Event cards and diary story cards, shared by the homepage and the agenda page.
import { h, url } from './dom.js';
import { t, formatRange } from './i18n.js';
import { text, eventStatus, safeUrl } from './posts.js';
import { CONTACT_EMAIL } from './config.js';

const statusChip = (s) => h('span', { class: `chip chip-${s}` }, t(`status.${s}`));
const postUrl = (p) => url(`evento.html?id=${encodeURIComponent(p.id)}`);

export function eventCard(p) {
  const s = eventStatus(p);
  return h('a', { class: 'event-card', href: postUrl(p), 'data-track': 'event_card' },
    statusChip(s),
    h('span', { class: 'when' }, formatRange(p.starts_on, p.ends_on)),
    h('span', { class: 'title' }, text(p, 'title')),
    text(p, 'summary') ? h('span', { class: 'muted' }, text(p, 'summary')) : null,
    h('span', { class: 'more' }, t(s === 'open' ? 'event.signup' : 'event.more'), h('span', { 'aria-hidden': 'true' }, ' →')));
}

export function storyCard(p, tint = 'bg-peach') {
  const img = safeUrl(p.image_url || '');
  const meta = p.kind === 'event'
    ? `${t('kind.event')} · ${formatRange(p.starts_on, p.ends_on)}`
    : `${t('kind.story')}${p.starts_on ? ` · ${formatRange(p.starts_on)}` : ''}`;
  return h('a', { class: 'story', href: postUrl(p), 'data-track': 'diary_card' },
    h('div', { class: `thumb ${tint}` },
      img
        ? h('img', { src: img, alt: text(p, 'image_alt') || '', loading: 'lazy' })
        : h('img', { class: 'placeholder', src: url('img/mark.png'), alt: '' })),
    h('span', { class: 'meta' }, meta),
    h('span', { class: 'title' }, text(p, 'title')),
    text(p, 'summary') ? h('span', { class: 'summary' }, text(p, 'summary')) : null);
}

export function emptyUpcoming() {
  return h('p', { class: 'empty' }, t('agenda.empty'));
}

export function emptyDiary() {
  return h('p', { class: 'empty' }, t('diary.empty'));
}

export const TINTS = ['bg-peach', 'bg-mint', 'bg-sand'];

// Newsletter teaser on the agenda. Until a newsletter tool is set up, signing up
// is an email with the subject "Newsletter".
export function newsletterCard() {
  return h('aside', { class: 'newsletter' },
    h('div', {},
      h('span', { class: 'sheet-label' }, t('news.label')),
      h('h2', {}, t('news.title')),
      h('p', {}, t('news.text'))),
    h('a', { class: 'btn btn-peach', href: `mailto:${CONTACT_EMAIL}?subject=Newsletter`, 'data-track': 'newsletter_signup' }, t('news.cta')));
}
