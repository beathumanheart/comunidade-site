// Header, top notice and footer shared by the public pages.
import { h, url } from './dom.js';
import { t, lang, setLang, applyI18n, LANGS } from './i18n.js';
import { CONTACT_EMAIL, SOCIAL } from './config.js';
import { loadNotice, safeUrl } from './posts.js';

const tr = (key, attrs = {}, tag = 'span') => h(tag, { ...attrs, 'data-i18n': key }, t(key));

function langSwitch() {
  return h('div', { class: 'lang-switch', role: 'group', 'data-i18n-aria': 'lang.label', 'aria-label': t('lang.label') },
    LANGS.map((l) => h('button', {
      type: 'button',
      'data-lang-btn': l,
      'aria-pressed': String(l === lang()),
      lang: l,
      onclick: () => setLang(l),
    }, l.toUpperCase())));
}

function header() {
  const nav = h('nav', { class: 'site-nav', id: 'site-nav', 'data-i18n-aria': 'nav.label', 'aria-label': t('nav.label') },
    h('a', { href: url('#comunidade') }, tr('nav.community')),
    h('a', { href: url('#familias') }, tr('nav.families')),
    h('a', { href: url('agenda.html') }, tr('nav.agenda')),
    h('a', { href: url('envolve-te.html') }, tr('nav.involve')),
    langSwitch(),
    h('a', { class: 'btn btn-peach btn-small', href: url('#apoiar'), 'data-track': 'support_header' }, tr('nav.support')),
  );
  const toggle = h('button', {
    class: 'nav-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'site-nav',
    onclick: (e) => {
      const open = e.currentTarget.getAttribute('aria-expanded') === 'true';
      e.currentTarget.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    },
  }, h('span', { class: 'nav-toggle-bars', 'aria-hidden': 'true' }), tr('nav.menu', { class: 'visually-hidden' }));

  return h('header', { class: 'site-header' },
    h('div', { class: 'wrap header-row' },
      h('a', { class: 'brand', href: url('') },
        h('img', { src: url('img/mark.png'), alt: '', width: 52, height: 50 }),
        h('span', { class: 'brand-text' },
          tr('brand.name', { class: 'brand-name' }),
          tr('brand.sub', { class: 'brand-sub' }))),
      toggle,
      nav));
}

function footer() {
  const built = new Date(__BUILD_DATE__);
  const builtText = () => new Intl.DateTimeFormat(lang() === 'pt' ? 'pt-PT' : lang(), { day: 'numeric', month: 'long', year: 'numeric' }).format(built);
  const updated = h('span', { class: 'footer-updated' });
  const paintUpdated = () => { updated.textContent = `${t('footer.updated')}: ${builtText()}`; };
  paintUpdated();
  document.addEventListener('langchange', paintUpdated);

  return h('footer', { class: 'site-footer' },
    h('div', { class: 'wrap footer-grid' },
      h('div', {},
        tr('brand.name', { class: 'footer-brand' }, 'div'),
        h('p', {}, 'Quinta das Avelãs, Portagem', h('br'), 'Estação da Beirã, Beirã', h('br'), 'Marvão, Portugal')),
      h('div', {},
        tr('footer.contact', { class: 'footer-head' }, 'div'),
        h('a', { href: `mailto:${CONTACT_EMAIL}`, 'data-track': 'email_footer' }, CONTACT_EMAIL),
        h('a', { href: SOCIAL.instagram, rel: 'noopener' }, 'Instagram'),
        h('a', { href: SOCIAL.facebook, rel: 'noopener' }, 'Facebook'),
        h('a', { href: SOCIAL.youtube, rel: 'noopener' }, 'YouTube')),
      h('div', {},
        tr('footer.more', { class: 'footer-head' }, 'div'),
        h('a', { href: url('conhecer.html') }, tr('footer.know')),
        h('a', { href: url('dia-a-dia.html') }, tr('footer.daily')),
        h('a', { href: url('agenda.html') }, tr('nav.agenda')),
        h('a', { href: url('envolve-te.html') }, tr('nav.involve')),
        h('a', { href: url('privacidade.html') }, tr('footer.privacy')),
        h('a', { href: url('entrar.html') }, tr('footer.members'))),
      h('div', {},
        tr('footer.legal', { class: 'footer-head' }, 'div'),
        tr('footer.coop', {}, 'div'),
        tr('footer.assoc', {}, 'div'))),
    h('div', { class: 'wrap footer-rule' },
      tr('brand.sub', { class: 'footer-sub' }),
      updated));
}

async function notice(slot) {
  try {
    const n = await loadNotice();
    if (!n || !n.active) return;
    const paint = () => {
      slot.replaceChildren();
      const txt = n.text?.[lang()] || n.text?.pt;
      if (!txt) return;
      const link = safeUrl(n.link || '');
      slot.append(link
        ? h('a', { class: 'notice', href: link, 'data-track': 'notice' }, txt, h('span', { 'aria-hidden': 'true' }, ' →'))
        : h('div', { class: 'notice' }, txt));
    };
    paint();
    document.addEventListener('langchange', paint);
  } catch (e) { /* no notice */ }
}

// Sticky header: compact with a soft shadow once the page is scrolled, and its
// height is shared with CSS so jumps to a section don't hide under it.
function stickyHeader(head) {
  const root = document.documentElement;
  const setHeight = () => root.style.setProperty('--header-h', `${head.offsetHeight}px`);
  new ResizeObserver(setHeight).observe(head);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { head.classList.toggle('is-scrolled', window.scrollY > 40); ticking = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // On phones, close the menu after choosing a link.
  const nav = head.querySelector('.site-nav');
  const toggle = head.querySelector('.nav-toggle');
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a') && nav.classList.contains('open')) {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus();
    }
  });
}

// Round "back to top" button, shown after scrolling down a screen or so.
function backToTop() {
  const btn = h('button', { class: 'to-top', type: 'button', 'data-i18n-aria': 'nav.top', 'aria-label': t('nav.top') });
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>';
  btn.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.querySelector('.brand')?.focus({ preventScroll: true });
  });
  const update = () => btn.classList.toggle('show', window.scrollY > window.innerHeight * 0.9);
  window.addEventListener('scroll', update, { passive: true });
  update();
  return btn;
}

export function mountLayout() {
  const top = document.getElementById('site-header');
  const bottom = document.getElementById('site-footer');
  if (top) {
    const slot = h('div', { class: 'notice-slot' });
    // Placed directly in <body> (not in a wrapper) so the header can stick to the top.
    const head = header();
    top.replaceWith(h('a', { class: 'skip', href: '#main' }, tr('skip')), slot, head);
    notice(slot);
    stickyHeader(head);
  }
  document.body.append(backToTop());
  if (bottom) bottom.replaceWith(footer());
  applyI18n();
}
