// Members' area. One role: every member is Admin (create, edit, publish).
// No analytics here.
import './styles.css';
import { supabase, IMAGES_BUCKET } from './supabase.js';
import { t, setLang, applyI18n, LANGS, lang, formatRange } from './i18n.js';
import { h, url } from './dom.js';
import { eventStatus, safeUrl, postUrl } from './posts.js';
import { SUPABASE_URL, POSTHOG_DASHBOARD_URL, PLACES } from './config.js';
import { renderMarkdown } from './markdown.js';

const root = document.getElementById('admin');
const TEXT_FIELDS = ['title', 'summary', 'body', 'audience', 'price', 'image_alt'];

const state = {
  user: null,
  posts: [],
  view: 'list', // 'list' | 'edit' | 'notice' | 'members' | 'wiki' | 'wikiEdit'
  draft: null,
  editLang: 'pt',
  checks: [false, false, false, false],
  notice: null,
  members: [],
  wiki: [], // members-only wiki pages: { slug, title, body, position, updated_at, updated_by }
  wikiSlug: null,
  wikiDraft: null,
  message: null,
  busy: false,
};

const go = (view) => {
  state.view = view; state.message = null; render(); window.scrollTo(0, 0);
  // Keep the address in step with the wiki page shown, so it can be bookmarked and shared with members.
  const hash = view === 'wiki' && state.wikiSlug ? `#wiki/${state.wikiSlug}` : view === 'wiki' ? '#wiki' : '';
  if (window.location.hash !== hash) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
};
const fail = (error) => { state.busy = false; state.message = { kind: 'error', text: `${t('admin.error')} ${error.message || error}` }; render(); };
const msg = () => (state.message ? h('p', { class: `msg msg-${state.message.kind}`, role: state.message.kind === 'error' ? 'alert' : 'status' }, state.message.text) : null);

// ---------- data ----------
async function loadPosts() {
  const { data, error } = await supabase.from('posts').select('*').order('starts_on', { ascending: false, nullsFirst: true });
  if (error) throw error;
  state.posts = data;
}

function blankPost(kind) {
  return {
    id: null, kind, status: 'draft', starts_on: null, ends_on: null,
    place: kind === 'event' ? 'quinta' : null, place_other: '', signup_url: '', funding: 'none', image_url: '',
    i18n: { pt: {}, en: {}, es: {} },
  };
}

function openEditor(post) {
  const copy = JSON.parse(JSON.stringify(post));
  copy.i18n = { pt: {}, en: {}, es: {}, ...(copy.i18n || {}) };
  state.draft = copy;
  state.editLang = 'pt';
  state.checks = [false, false, false, false];
  go('edit');
}

function cleanDraft(status) {
  const d = state.draft;
  const i18n = {};
  for (const l of LANGS) {
    const src = d.i18n[l] || {};
    const out = {};
    for (const f of TEXT_FIELDS) if (src[f] && String(src[f]).trim()) out[f] = String(src[f]).trim();
    if (Object.keys(out).length) i18n[l] = out;
  }
  return {
    kind: d.kind,
    status,
    starts_on: d.starts_on || null,
    ends_on: d.kind === 'event' ? (d.ends_on || null) : null,
    place: d.kind === 'event' ? (d.place || null) : null,
    place_other: d.place === 'other' ? (d.place_other || '').trim() || null : null,
    signup_url: d.kind === 'event' ? safeUrl((d.signup_url || '').trim()) : null,
    funding: d.funding || 'none',
    image_url: safeUrl((d.image_url || '').trim()),
    i18n,
  };
}

async function save(status) {
  const d = state.draft;
  if (!(d.i18n.pt?.title || '').trim()) { state.message = { kind: 'error', text: t('admin.needTitle') }; render(); return; }
  if (d.kind === 'event' && !d.starts_on) { state.message = { kind: 'error', text: t('admin.needDate') }; render(); return; }
  state.busy = true; render();
  const row = cleanDraft(status);
  const q = d.id
    ? supabase.from('posts').update(row).eq('id', d.id).select().single()
    : supabase.from('posts').insert(row).select().single();
  const { data, error } = await q;
  if (error) return fail(error);
  await loadPosts().catch(() => {});
  state.busy = false;
  state.draft = { ...data, i18n: { pt: {}, en: {}, es: {}, ...data.i18n } };
  state.message = { kind: 'ok', text: t('admin.saved') };
  render();
}

async function remove() {
  if (!state.draft.id || !window.confirm(t('admin.confirmDelete'))) return;
  const { error } = await supabase.from('posts').delete().eq('id', state.draft.id);
  if (error) return fail(error);
  await loadPosts();
  go('list');
}

async function uploadImage(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { fail(new Error('max 5 MB')); return; }
  state.busy = true; render();
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(IMAGES_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
  if (error) return fail(error);
  const { data } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);
  state.draft.image_url = data.publicUrl;
  state.busy = false;
  render();
}

async function loadNoticeSetting() {
  const { data, error } = await supabase.from('settings').select('value').eq('key', 'notice').maybeSingle();
  if (error) throw error;
  state.notice = data?.value || { active: false, link: '', text: { pt: '', en: '', es: '' } };
  state.notice.text = { pt: '', en: '', es: '', ...(state.notice.text || {}) };
}

async function saveNotice() {
  const n = state.notice;
  const value = { active: Boolean(n.active), link: safeUrl((n.link || '').trim()) || '', text: n.text };
  const { error } = await supabase.from('settings').upsert({ key: 'notice', value, updated_at: new Date().toISOString() });
  if (error) return fail(error);
  state.message = { kind: 'ok', text: t('admin.saved') };
  render();
}

async function loadMembers() {
  const { data, error } = await supabase.from('members').select('email, added_at').order('added_at');
  if (error) throw error;
  state.members = data;
}

// ---------- wiki (members only: the database refuses it to anyone who is not a member) ----------
const WIKI_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function loadWiki() {
  const { data, error } = await supabase.from('wiki_pages').select('*').order('position').order('title');
  // PGRST205 / 42P01: the wiki table does not exist yet (supabase/schema.sql section 6 not run).
  if (error) throw (error.code === 'PGRST205' || error.code === '42P01') ? new Error(t('wiki.notSetUp')) : error;
  state.wiki = data;
  if (!state.wiki.some((p) => p.slug === state.wikiSlug)) state.wikiSlug = state.wiki[0]?.slug || null;
}

function openWikiPage(slug) {
  if (!state.wiki.some((p) => p.slug === slug)) { state.message = { kind: 'error', text: `${t('wiki.notFound')} ${slug}` }; render(); return; }
  state.wikiSlug = slug;
  go('wiki');
}

function editWikiPage(page) {
  state.wikiDraft = page
    ? { ...page, isNew: false }
    : { slug: '', title: '', body: '', position: (Math.max(0, ...state.wiki.map((p) => p.position)) + 10), isNew: true };
  go('wikiEdit');
}

async function saveWikiPage() {
  const d = state.wikiDraft;
  const title = (d.title || '').trim();
  const slug = (d.slug || '').trim().toLowerCase();
  if (!title) { state.message = { kind: 'error', text: t('wiki.needTitle') }; render(); return; }
  if (!WIKI_SLUG_RE.test(slug)) { state.message = { kind: 'error', text: t('wiki.badSlug') }; render(); return; }
  state.busy = true; render();
  const row = { title, body: d.body || '', position: Number(d.position) || 100 };
  const q = d.isNew
    ? supabase.from('wiki_pages').insert({ slug, ...row }).select().single()
    : supabase.from('wiki_pages').update(row).eq('slug', slug).select().single();
  const { error } = await q;
  if (error) return fail(error);
  state.busy = false;
  await loadWiki().catch(() => {});
  state.wikiSlug = slug;
  go('wiki');
  state.message = { kind: 'ok', text: t('admin.saved') };
  render();
}

async function deleteWikiPage() {
  const d = state.wikiDraft;
  if (d.isNew || !window.confirm(t('admin.confirmDelete'))) return;
  const { error } = await supabase.from('wiki_pages').delete().eq('slug', d.slug);
  if (error) return fail(error);
  state.wikiSlug = null;
  await loadWiki();
  go('wiki');
}

// ---------- views ----------
function langLabel(post) {
  return h('span', {}, LANGS.map((l, i) => {
    const has = Boolean(post.i18n?.[l]?.title);
    return [i ? ' · ' : '', has ? l.toUpperCase() : h('span', { class: 'missing' }, `${l.toUpperCase()} ${t('admin.missing')}`)];
  }).flat());
}

function listView() {
  const rows = state.posts.map((p) => {
    const s = eventStatus(p);
    return h('tr', {},
      h('td', {}, h('b', {}, p.i18n?.pt?.title || '—')),
      h('td', {}, p.kind === 'event' ? t('kind.event') : t('kind.story')),
      h('td', {}, p.starts_on ? formatRange(p.starts_on, p.ends_on) : '—'),
      h('td', {},
        h('span', { class: `chip chip-${p.status}` }, t(p.status === 'published' ? 'admin.published' : 'admin.draft')),
        s === 'done' ? [' ', h('span', { class: 'chip chip-done' }, t('status.done'))] : null),
      h('td', {}, langLabel(p)),
      h('td', {}, h('button', { class: 'link-btn', type: 'button', onclick: () => openEditor(p) }, t('admin.edit'))));
  });
  return h('section', { class: 'admin-section' },
    h('div', { class: 'split-head' },
      h('h1', { class: 'h-section' }, t('admin.posts')),
      h('div', { class: 'btn-row', style: 'justify-content:flex-start' },
        h('button', { class: 'btn btn-peach', type: 'button', onclick: () => openEditor(blankPost('event')) }, t('admin.newEvent')),
        h('button', { class: 'btn btn-outline', type: 'button', onclick: () => openEditor(blankPost('story')) }, t('admin.newStory')))),
    msg(),
    state.posts.length
      ? h('div', { class: 'table-box' }, h('table', {},
        h('thead', {}, h('tr', {}, ['admin.col.title', 'admin.col.kind', 'admin.col.date', 'admin.col.status', 'admin.col.langs'].map((k) => h('th', { scope: 'col' }, t(k))), h('th', { scope: 'col' }, h('span', { class: 'visually-hidden' }, t('admin.edit'))))),
        h('tbody', {}, rows)))
      : h('p', { class: 'empty' }, t('admin.none')));
}

function textInput(field, labelKey, multiline = false) {
  const d = state.draft;
  const id = `f-${field}-${state.editLang}`;
  const value = d.i18n[state.editLang]?.[field] || '';
  const onInput = (e) => { d.i18n[state.editLang] = { ...(d.i18n[state.editLang] || {}), [field]: e.target.value }; };
  const ph = state.editLang !== 'pt' ? d.i18n.pt?.[field] || '' : '';
  return h('div', { class: 'field' },
    h('label', { for: id }, t(labelKey)),
    multiline
      ? h('textarea', { id, rows: field === 'body' ? 8 : 3, placeholder: ph, oninput: onInput }, value)
      : h('input', { id, type: 'text', value, placeholder: ph, oninput: onInput }));
}

function editView() {
  const d = state.draft;
  const isEvent = d.kind === 'event';
  const set = (k) => (e) => { d[k] = e.target.value; };

  const langTabs = h('div', { class: 'lang-switch', role: 'group', 'aria-label': t('lang.label') },
    LANGS.map((l) => h('button', {
      type: 'button', 'aria-pressed': String(state.editLang === l),
      onclick: () => { state.editLang = l; render(); },
    }, d.i18n[l]?.title ? l.toUpperCase() : `${l.toUpperCase()} · ${t('admin.missing')}`)));

  const allChecked = state.checks.every(Boolean);
  const checklist = h('fieldset', { class: 'checklist' },
    h('legend', {}, t('admin.check.title')),
    [1, 2, 3, 4].map((n, i) => h('label', { class: 'check' },
      h('input', { type: 'checkbox', checked: state.checks[i], onchange: (e) => { state.checks[i] = e.target.checked; render(); } }),
      h('span', {}, t(`admin.check.${n}`)))),
    allChecked ? null : h('p', { class: 'hint' }, t('admin.check.need')));

  const img = safeUrl(d.image_url || '');
  return h('section', { class: 'admin-section' },
    h('div', { class: 'split-head' },
      h('h1', { class: 'h-section', style: 'font-size: 48px' }, `${t('admin.editing')}: ${d.i18n.pt?.title || (isEvent ? t('kind.event') : t('kind.story'))}`),
      h('button', { class: 'btn btn-outline btn-small', type: 'button', onclick: () => go('list') }, t('admin.cancel'))),
    msg(),
    h('form', { class: 'editor', onsubmit: (e) => e.preventDefault() },
      h('div', { class: 'editor-card' },
        h('div', { class: 'split-head' }, h('span', { class: 'sheet-label' }, `${t('admin.f.kind')}: ${isEvent ? t('kind.event') : t('kind.story')}`), langTabs),
        h('p', { class: 'hint' }, t('admin.f.langNote')),
        textInput('title', 'admin.f.title'),
        textInput('summary', 'admin.f.summary', true),
        textInput('body', 'admin.f.body', true),
        isEvent ? h('div', { class: 'grid-2' }, textInput('audience', 'admin.f.audience'), textInput('price', 'admin.f.price')) : null),

      h('div', { class: 'editor-card grid-2' },
        h('div', { class: 'field' }, h('label', { for: 'f-start' }, t(isEvent ? 'admin.f.start' : 'admin.f.storyDate')),
          h('input', { id: 'f-start', type: 'date', value: d.starts_on || '', onchange: set('starts_on') })),
        isEvent ? h('div', { class: 'field' }, h('label', { for: 'f-end' }, t('admin.f.end')),
          h('input', { id: 'f-end', type: 'date', value: d.ends_on || '', onchange: set('ends_on') }),
          h('span', { class: 'hint' }, t('admin.f.endHint'))) : null,
        isEvent ? h('div', { class: 'field' }, h('label', { for: 'f-place' }, t('admin.f.place')),
          h('select', { id: 'f-place', onchange: (e) => { d.place = e.target.value; render(); } },
            Object.entries(PLACES).map(([k, p]) => h('option', { value: k, selected: d.place === k }, p.name)),
            h('option', { value: 'other', selected: d.place === 'other' }, t('admin.f.placeOther'))),
          d.place === 'other' ? h('input', { type: 'text', 'aria-label': t('admin.f.placeOther'), value: d.place_other || '', oninput: set('place_other') }) : null) : null,
        isEvent ? h('div', { class: 'field' }, h('label', { for: 'f-signup' }, t('admin.f.signup')),
          h('input', { id: 'f-signup', type: 'url', placeholder: 'https://', value: d.signup_url || '', oninput: set('signup_url') })) : null),

      h('fieldset', { class: 'editor-card' },
        h('legend', {}, t('admin.f.funding')),
        [['none', 'admin.f.fundNone'], ['enraizar', 'admin.f.fundEnraizar'], ['ces', 'admin.f.fundCes']].map(([v, k]) => h('label', { class: 'check' },
          h('input', { type: 'radio', name: 'funding', value: v, checked: d.funding === v, onchange: () => { d.funding = v; } }),
          h('span', {}, t(k))))),

      h('div', { class: 'editor-card' },
        h('div', { class: 'field' },
          h('label', { for: 'f-image' }, t('admin.f.image')),
          img ? h('img', { class: 'editor-thumb', src: img, alt: '' }) : null,
          h('input', { id: 'f-image', type: 'file', accept: 'image/jpeg,image/png,image/webp', onchange: (e) => uploadImage(e.target.files[0]) }),
          img ? h('button', { class: 'link-btn', type: 'button', onclick: () => { d.image_url = ''; render(); } }, t('admin.f.imageRemove')) : null),
        textInput('image_alt', 'admin.f.imageAlt')),

      checklist,
      h('div', { class: 'btn-row', style: 'justify-content:flex-start; align-items:center' },
        h('button', { class: 'btn btn-peach', type: 'button', disabled: !allChecked || state.busy, onclick: () => save('published') }, t('admin.publish')),
        h('button', { class: 'btn btn-outline', type: 'button', disabled: state.busy, onclick: () => save('draft') }, t(d.status === 'published' ? 'admin.unpublish' : 'admin.saveDraft')),
        d.id && d.status === 'published' ? h('a', { href: postUrl(d), target: '_blank', rel: 'noopener' }, t('admin.preview')) : null,
        d.id ? h('button', { class: 'link-btn danger', type: 'button', onclick: remove }, t('admin.delete')) : null),
      d.updated_at ? h('p', { class: 'hint' }, `${t('admin.lastChange')}: ${d.updated_by || '—'}, ${new Date(d.updated_at).toLocaleString(lang() === 'pt' ? 'pt-PT' : lang())}`) : null));
}

function noticeView() {
  const n = state.notice;
  if (!n) return h('p', { class: 'empty' }, t('loading'));
  return h('section', { class: 'admin-section' },
    h('h1', { class: 'h-section' }, t('admin.notice')),
    msg(),
    h('form', { class: 'editor-card form', onsubmit: (e) => { e.preventDefault(); saveNotice(); } },
      h('p', { class: 'hint' }, t('admin.notice.hint')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: n.active, onchange: (e) => { n.active = e.target.checked; } }), h('span', {}, t('admin.notice.active'))),
      LANGS.map((l) => h('div', { class: 'field' },
        h('label', { for: `n-${l}` }, `${t('admin.notice.text')} (${l.toUpperCase()})`),
        h('input', { id: `n-${l}`, type: 'text', value: n.text[l] || '', oninput: (e) => { n.text[l] = e.target.value; } }))),
      h('div', { class: 'field' }, h('label', { for: 'n-link' }, t('admin.notice.link')),
        h('input', { id: 'n-link', type: 'url', placeholder: 'https://', value: n.link || '', oninput: (e) => { n.link = e.target.value; } })),
      h('div', {}, h('button', { class: 'btn btn-peach', type: 'submit' }, t('admin.notice.save')))));
}

function membersView() {
  const ref = (() => { try { return new URL(SUPABASE_URL).hostname.split('.')[0]; } catch (e) { return ''; } })();
  return h('section', { class: 'admin-section' },
    h('h1', { class: 'h-section' }, t('admin.members')),
    h('p', { class: 'lead' }, t('admin.members.role')),
    h('p', {}, t('admin.members.how')),
    ref ? h('p', {}, h('a', { class: 'btn btn-outline btn-small', href: `https://supabase.com/dashboard/project/${ref}/auth/users`, target: '_blank', rel: 'noopener' }, t('admin.members.open'))) : null,
    msg(),
    h('div', { class: 'table-box' }, h('table', {},
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Email'), h('th', { scope: 'col' }, t('admin.col.status')), h('th', { scope: 'col' }, t('admin.col.date')))),
      h('tbody', {}, state.members.map((m) => h('tr', {}, h('td', {}, m.email), h('td', {}, t('admin.role')), h('td', {}, new Date(m.added_at).toLocaleDateString(lang() === 'pt' ? 'pt-PT' : lang()))))))));
}

function wikiView() {
  const page = state.wiki.find((p) => p.slug === state.wikiSlug);
  const locale = lang() === 'pt' ? 'pt-PT' : lang();
  return h('section', { class: 'admin-section' },
    h('div', { class: 'split-head' },
      h('h1', { class: 'h-section' }, t('wiki.title')),
      h('button', { class: 'btn btn-outline btn-small', type: 'button', onclick: () => editWikiPage(null) }, t('wiki.new'))),
    h('p', { class: 'hint' }, t('wiki.private')),
    msg(),
    state.wiki.length
      ? h('div', { class: 'wiki' },
        h('nav', { class: 'wiki-toc', 'aria-label': t('wiki.title') },
          h('ol', {}, state.wiki.map((p) => h('li', {}, h('a', {
            href: `#wiki/${p.slug}`, 'aria-current': p.slug === state.wikiSlug ? 'page' : null,
            onclick: (e) => { e.preventDefault(); openWikiPage(p.slug); },
          }, p.title))))),
        page ? h('article', { class: 'wiki-page editor-card' },
          h('div', { class: 'split-head' },
            h('h2', { class: 'wiki-title' }, page.title),
            h('button', { class: 'link-btn', type: 'button', onclick: () => editWikiPage(page) }, t('admin.edit'))),
          page.updated_at ? h('p', { class: 'hint' }, `${t('admin.lastChange')}: ${new Date(page.updated_at).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })}${page.updated_by ? ` · ${page.updated_by}` : ''}`) : null,
          h('div', { class: 'wiki-body' }, renderMarkdown(page.body, openWikiPage))) : null)
      : h('p', { class: 'empty' }, t('wiki.empty')));
}

function wikiEditView() {
  const d = state.wikiDraft;
  const set = (k) => (e) => { d[k] = e.target.value; };
  return h('section', { class: 'admin-section' },
    h('div', { class: 'split-head' },
      h('h1', { class: 'h-section', style: 'font-size: 48px' }, `${t('admin.editing')}: ${d.title || t('wiki.new')}`),
      h('button', { class: 'btn btn-outline btn-small', type: 'button', onclick: () => go('wiki') }, t('admin.cancel'))),
    msg(),
    h('form', { class: 'editor', onsubmit: (e) => { e.preventDefault(); saveWikiPage(); } },
      h('div', { class: 'editor-card' },
        h('div', { class: 'field' }, h('label', { for: 'w-title' }, t('admin.f.title')),
          h('input', { id: 'w-title', type: 'text', value: d.title, oninput: set('title') })),
        h('div', { class: 'grid-2' },
          h('div', { class: 'field' }, h('label', { for: 'w-slug' }, t('wiki.slug')),
            h('input', { id: 'w-slug', type: 'text', value: d.slug, disabled: !d.isNew, pattern: '[a-z0-9-]+', oninput: set('slug') }),
            h('span', { class: 'hint' }, t('wiki.slugHint'))),
          h('div', { class: 'field' }, h('label', { for: 'w-pos' }, t('wiki.position')),
            h('input', { id: 'w-pos', type: 'number', step: '1', value: String(d.position), oninput: set('position') }))),
        h('div', { class: 'field' }, h('label', { for: 'w-body' }, t('wiki.body')),
          h('textarea', { id: 'w-body', class: 'wiki-source', rows: 26, spellcheck: 'true', oninput: set('body') }, d.body),
          h('span', { class: 'hint' }, t('wiki.markdownHint')))),
      h('p', { class: 'hint' }, t('wiki.noSecrets')),
      h('div', { class: 'btn-row', style: 'justify-content:flex-start; align-items:center' },
        h('button', { class: 'btn btn-peach', type: 'submit', disabled: state.busy }, t('wiki.save')),
        d.isNew ? null : h('button', { class: 'link-btn danger', type: 'button', onclick: deleteWikiPage }, t('admin.delete')))));
}

function shell(content) {
  const navBtn = (view, key, onOpen) => h('button', {
    type: 'button', class: 'admin-nav-btn', 'aria-current': state.view === view || (view === 'list' && state.view === 'edit') || (view === 'wiki' && state.view === 'wikiEdit') ? 'page' : null,
    onclick: async () => { if (onOpen) { try { await onOpen(); } catch (e) { fail(e); return; } } go(view); },
  }, t(key));
  return [
    h('header', { class: 'admin-top' },
      h('a', { class: 'brand', href: url('') }, h('img', { src: url('img/mark.png'), alt: '', width: 40, height: 39 }), h('span', { class: 'brand-name', style: 'font-size:28px' }, t('admin.title'))),
      h('div', { class: 'admin-top-right' },
        h('div', { class: 'lang-switch', role: 'group', 'aria-label': t('lang.label') }, LANGS.map((l) => h('button', { type: 'button', 'aria-pressed': String(l === lang()), onclick: () => { setLang(l); render(); } }, l.toUpperCase()))),
        h('a', { href: url('') }, t('admin.viewSite')),
        h('span', { class: 'who' }, `${state.user.email} · ${t('admin.role')}`),
        h('button', { class: 'link-btn', type: 'button', onclick: async () => { await supabase.auth.signOut(); window.location.href = url('entrar.html'); } }, t('admin.signOut')))),
    h('div', { class: 'admin-body' },
      h('nav', { class: 'admin-nav', 'aria-label': t('admin.title') },
        navBtn('list', 'admin.posts', loadPosts),
        navBtn('notice', 'admin.notice', loadNoticeSetting),
        navBtn('members', 'admin.members', loadMembers),
        navBtn('wiki', 'wiki.title', loadWiki),
        POSTHOG_DASHBOARD_URL ? h('a', { class: 'admin-nav-btn', href: POSTHOG_DASHBOARD_URL, target: '_blank', rel: 'noopener' }, t('admin.visits'), h('span', { 'aria-hidden': 'true' }, ' ↗')) : null,
        h('p', { class: 'admin-hint' }, t('admin.rulesHint'))),
      h('main', { id: 'main', class: 'admin-main' }, content)),
  ];
}

function render() {
  applyI18n();
  const content = { list: listView, edit: editView, notice: noticeView, members: membersView, wiki: wikiView, wikiEdit: wikiEditView }[state.view]();
  root.replaceChildren(...shell(content));
}

function blocked(text) {
  root.replaceChildren(h('main', { class: 'auth-wrap' }, h('div', { class: 'auth-card' },
    h('h1', { class: 'display auth-title' }, t('admin.title')),
    h('p', { class: 'msg msg-error' }, text),
    h('a', { href: url('entrar.html') }, t('login.title')))));
}

(async () => {
  applyI18n();
  if (!supabase) { blocked(t('login.notConfigured')); return; }
  const { data } = await supabase.auth.getSession();
  if (!data.session) { window.location.href = url('entrar.html'); return; }
  state.user = data.session.user;
  const { data: me, error } = await supabase.from('members').select('user_id').eq('user_id', state.user.id).maybeSingle();
  if (error || !me) {
    blocked(lang() === 'pt' ? 'Esta conta ainda não é membro. Pede a quem gere o site que te convide.' : lang() === 'es' ? 'Esta cuenta aún no es miembro. Pide a quien gestiona el sitio que te invite.' : 'This account is not a member yet. Ask whoever runs the site to invite you.');
    return;
  }
  try { await loadPosts(); } catch (e) { fail(e); return; }
  // membros/#wiki or membros/#wiki/<page> opens the wiki straight away.
  const wikiHash = window.location.hash.match(/^#wiki(?:\/([a-z0-9-]+))?$/);
  if (wikiHash) {
    try { await loadWiki(); } catch (e) { fail(e); return; }
    if (wikiHash[1] && state.wiki.some((p) => p.slug === wikiHash[1])) state.wikiSlug = wikiHash[1];
    go('wiki');
    return;
  }
  render();
})();
