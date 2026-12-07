// Event cards and diary story cards, shared by the homepage and the agenda page.
import { h, url } from './dom.js';
import { t, formatRange, lang } from './i18n.js';
import { track } from './analytics.js';
import { text, eventStatus, safeUrl, postUrl } from './posts.js';
import { NEWSLETTER_FORM_URL } from './config.js';

const statusChip = (s) => h('span', { class: `chip chip-${s}` }, t(`status.${s}`));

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

// Newsletter box on the agenda: a sign-up form in the site's own style and the
// visitor's language. It posts to the Brevo form (double opt-in), so people join
// the list only after clicking the link in the confirmation email. After that,
// Brevo sends them to agenda.html?newsletter=confirmed, which shows a thank-you.
// State lives outside the card, so switching language keeps what was typed or sent.
const news = { email: '', status: 'idle' }; // idle | sending | sent | error | invalid

async function subscribe(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (news.status === 'sending') return;
  news.email = form.EMAIL.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(news.email)) { news.status = 'invalid'; return refresh(); }
  news.status = 'sending'; refresh();
  const body = new FormData();
  body.append('EMAIL', news.email);
  body.append('email_address_check', form.email_address_check.value); // honeypot, stays empty
  body.append('locale', lang());
  try {
    const res = await fetch(`${NEWSLETTER_FORM_URL}?isAjax=1`, { method: 'POST', body });
    const data = await res.json().catch(() => ({}));
    news.status = data.success ? 'sent' : (data.errors && data.errors.EMAIL ? 'invalid' : 'error');
  } catch (err) {
    news.status = 'error';
  }
  if (news.status === 'sent') track('newsletter_signup_sent', { lang: lang() });
  refresh();
}

function refresh() {
  const box = document.querySelector('aside.newsletter');
  if (box) box.replaceWith(newsletterCard());
}

export function newsletterCard() {
  const confirmed = new URLSearchParams(location.search).get('newsletter') === 'confirmed';
  if (confirmed || news.status === 'sent') {
    const k = confirmed ? 'news.confirmed' : 'news.sent';
    return h('aside', { class: 'newsletter', 'aria-live': 'polite' },
      h('div', {},
        h('span', { class: 'sheet-label' }, t(`${k}.label`)),
        h('h2', {}, t(`${k}.title`)),
        h('p', {}, t(`${k}.text`))));
  }
  const sending = news.status === 'sending';
  const problem = news.status === 'invalid' ? t('news.invalid') : news.status === 'error' ? t('news.error') : null;
  return h('aside', { class: 'newsletter' },
    h('div', {},
      h('span', { class: 'sheet-label' }, t('news.label')),
      h('h2', {}, t('news.title')),
      h('p', {}, t('news.text'))),
    h('form', { class: 'newsletter-form', novalidate: true, onsubmit: subscribe },
      h('label', { for: 'news-email', class: 'visually-hidden' }, t('news.email')),
      h('div', { class: 'newsletter-row' },
        h('input', { type: 'email', id: 'news-email', name: 'EMAIL', autocomplete: 'email', required: true,
          placeholder: t('news.placeholder'), value: news.email, 'aria-invalid': news.status === 'invalid' ? 'true' : null,
          'aria-describedby': 'news-hint' }),
        h('button', { class: 'btn btn-peach', type: 'submit', disabled: sending, 'data-track': 'newsletter_signup' },
          sending ? t('news.sending') : t('news.cta'))),
      // Honeypot for bots, hidden from people and screen readers.
      h('input', { type: 'text', name: 'email_address_check', value: '', tabindex: '-1', autocomplete: 'off',
        'aria-hidden': 'true', class: 'visually-hidden' }),
      problem ? h('p', { class: 'msg msg-error', role: 'alert' }, problem) : null,
      h('p', { id: 'news-hint', class: 'hint' }, t('news.hint'), ' ',
        h('a', { href: url('privacidade.html') }, t('news.privacy')))));
}
