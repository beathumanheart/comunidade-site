// Sign in, set a password after an invite, reset a forgotten password.
// No analytics on this page.
import './styles.css';
import { supabase } from './supabase.js';
import { t, setLang, applyI18n, LANGS, lang } from './i18n.js';
import { h, url } from './dom.js';
import { CONTACT_EMAIL } from './config.js';

const card = document.getElementById('auth-card');
const MEMBERS = url('membros/');

document.getElementById('lang-slot').append(...LANGS.map((l, i) => [
  i ? ' ' : '',
  h('button', { type: 'button', class: 'link-btn', 'data-lang-btn': l, 'aria-pressed': String(l === lang()), onclick: () => { setLang(l); render(); } }, l.toUpperCase()),
]).flat());

let mode = 'signin'; // 'signin' | 'forgot' | 'newpass' | 'off'
let message = null; // { kind: 'error' | 'ok', text }

const field = (id, labelKey, type, autocomplete) => h('div', { class: 'field' },
  h('label', { for: id }, t(labelKey)),
  h('input', { id, name: id, type, autocomplete, required: true }));

function msg() {
  return message ? h('p', { class: `msg msg-${message.kind}`, role: message.kind === 'error' ? 'alert' : 'status' }, message.text) : null;
}

function render() {
  applyI18n();
  const label = h('span', { class: 'sheet-label' }, t('login.label'));
  if (mode === 'off') {
    card.replaceChildren(label, h('h1', { class: 'display auth-title' }, t('login.title')), h('p', { class: 'msg msg-error' }, t('login.notConfigured')));
    return;
  }
  if (mode === 'newpass') {
    const form = h('form', { class: 'form', onsubmit: savePassword },
      field('password', 'login.newPassword', 'password', 'new-password'),
      msg(),
      h('button', { class: 'btn btn-peach', type: 'submit' }, t('login.save')));
    card.replaceChildren(label, h('h1', { class: 'display auth-title' }, t('login.newTitle')), form);
    return;
  }
  if (mode === 'forgot') {
    const form = h('form', { class: 'form', onsubmit: sendReset },
      field('email', 'login.email', 'email', 'username'),
      msg(),
      h('button', { class: 'btn btn-peach', type: 'submit' }, t('login.sendReset')),
      h('button', { class: 'link-btn', type: 'button', onclick: () => { mode = 'signin'; message = null; render(); } }, t('login.title')));
    card.replaceChildren(label, h('h1', { class: 'display auth-title' }, t('login.forgot')), form);
    return;
  }
  const form = h('form', { class: 'form', onsubmit: signIn },
    field('email', 'login.email', 'email', 'username'),
    field('password', 'login.password', 'password', 'current-password'),
    msg(),
    h('button', { class: 'btn btn-peach', type: 'submit' }, t('login.submit')),
    h('button', { class: 'link-btn', type: 'button', onclick: () => { mode = 'forgot'; message = null; render(); } }, t('login.forgot')));
  card.replaceChildren(label, h('h1', { class: 'display auth-title' }, t('login.title')), form,
    h('p', { class: 'auth-note' }, `${t('login.noAccount')} `, h('a', { href: `mailto:${CONTACT_EMAIL}` }, CONTACT_EMAIL), '.'));
  card.querySelector('#email')?.focus();
}

async function signIn(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const { error } = await supabase.auth.signInWithPassword({ email: fd.get('email').trim(), password: fd.get('password') });
  if (error) { message = { kind: 'error', text: t('login.failed') }; render(); return; }
  window.location.href = MEMBERS;
}

async function sendReset(e) {
  e.preventDefault();
  const email = new FormData(e.target).get('email').trim();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: new URL(url('entrar.html'), window.location.origin).href });
  // Same answer whether or not the account exists.
  message = { kind: 'ok', text: t('login.resetSent') };
  render();
}

async function savePassword(e) {
  e.preventDefault();
  const password = new FormData(e.target).get('password');
  if (password.length < 10) { message = { kind: 'error', text: t('login.tooShort') }; render(); return; }
  const { error } = await supabase.auth.updateUser({ password });
  if (error) { message = { kind: 'error', text: `${t('admin.error')} ${error.message}` }; render(); return; }
  window.location.href = MEMBERS;
}

(async () => {
  if (!supabase) { mode = 'off'; render(); return; }
  supabase.auth.onAuthStateChange((event) => {
    if (event === 'PASSWORD_RECOVERY') { mode = 'newpass'; message = null; render(); }
  });
  const { data } = await supabase.auth.getSession();
  if (data.session && (window.__authType === 'invite' || window.__authType === 'recovery')) {
    mode = 'newpass';
  } else if (data.session) {
    window.location.href = MEMBERS;
    return;
  }
  render();
})();
