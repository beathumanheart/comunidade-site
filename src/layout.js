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
      tr('footer.rule'),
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

export function mountLayout() {
  const top = document.getElementById('site-header');
  const bottom = document.getElementById('site-footer');
  if (top) {
    const slot = h('div', { class: 'notice-slot' });
    top.replaceWith(h('div', {}, h('a', { class: 'skip', href: '#main' }, tr('skip')), slot, header()));
    notice(slot);
  }
  if (bottom) bottom.replaceWith(footer());
  applyI18n();
}
