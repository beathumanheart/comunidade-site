// Email address shown as a peach pill: the address is selectable (and opens
// the mail app on click), with a Copy button next to it.
import { h } from './dom.js';
import { t } from './i18n.js';

const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>';
const DONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back */ }
  const ta = h('textarea', { readonly: true, style: 'position:fixed;opacity:0' });
  ta.value = text; document.body.append(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { /* ignore */ }
  ta.remove();
  return ok;
}

export function mailChip(email, track) {
  const icon = h('span', { class: 'mail-chip-icon' });
  icon.innerHTML = COPY_ICON; // static, trusted markup
  const label = h('span', { class: 'mail-chip-label' });
  const status = h('span', { class: 'visually-hidden', 'aria-live': 'polite' });
  const btn = h('button', { class: 'mail-chip-copy', type: 'button', 'data-track': track ? `${track}_copy` : null }, icon, label);
  let timer = 0;
  const paint = (copied = false) => {
    label.textContent = t(copied ? 'mail.copied' : 'mail.copy');
    btn.setAttribute('aria-label', `${t(copied ? 'mail.copied' : 'mail.copy')}: ${email}`);
    icon.innerHTML = copied ? DONE_ICON : COPY_ICON;
    btn.classList.toggle('is-done', copied);
  };
  btn.addEventListener('click', async () => {
    if (!(await copyText(email))) return;
    paint(true); status.textContent = t('mail.copied');
    clearTimeout(timer);
    timer = setTimeout(() => { paint(false); status.textContent = ''; }, 2000);
  });
  document.addEventListener('langchange', () => paint(btn.classList.contains('is-done')));
  paint();
  return h('div', { class: 'mail-chip' },
    h('a', { class: 'mail-chip-addr', href: `mailto:${email}`, 'data-track': track || null },
      // allow a tidy line break after the @ on very narrow screens
      ...email.split('@').flatMap((part, i) => (i ? ['@', h('wbr'), part] : [part]))),
    btn, status);
}
