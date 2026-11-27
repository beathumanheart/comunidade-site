import './styles.css';
import { mountLayout } from './layout.js';
import { mountGalleries } from './gallery.js';
import { initAnalytics } from './analytics.js';
import { lang } from './i18n.js';
import { h, url } from './dom.js';
import { PAGES } from './content/pages.js';
import { loadPublic } from './posts.js';
import { eventCard, storyCard, emptyUpcoming, emptyDiary, TINTS } from './cards.js';
import { CONTACT_EMAIL, FUNDING, PLACES } from './config.js';

mountLayout();
mountGalleries();
initAnalytics();

const mail = (subject) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
document.getElementById('families-mail').href = mail('Conhecer o projeto');
document.getElementById('door-partners').href = mail('Projetos semelhantes e parcerias');
document.getElementById('door-local').href = url('envolve-te.html#voluntariado');
document.getElementById('apoiar').href = url('envolve-te.html#apoiar');
document.getElementById('door-ces').href = url('envolve-te.html#ces');
document.getElementById('map-quinta').href = PLACES.quinta.map;
document.getElementById('map-beira').href = PLACES.beira.map;

function paintCesFunding() {
  const box = document.getElementById('ces-funding');
  const f = FUNDING.ces;
  box.replaceChildren(...[
    f.image ? h('img', { src: `${import.meta.env.BASE_URL}${f.image}`, alt: '' }) : null,
    h('span', {}, f.text[lang()] || f.text.pt),
  ].filter(Boolean));
}

// The first questions of "Conhecer o projeto", linked to their answers.
const KNOW = ['como-aprendemos', 'chuva', 'seguranca', 'jogo-livre', 'onde'];
function paintKnow() {
  const page = PAGES.conhecer[lang()] || PAGES.conhecer.pt;
  document.getElementById('know-list').replaceChildren(...KNOW.map((id) => {
    const s = page.sections.find((x) => x.id === id);
    return h('li', {}, h('a', { href: url(`conhecer.html#${id}`), 'data-track': `know_${id}` }, s.title));
  }));
}

let data = null;
function paintPosts() {
  const up = document.getElementById('upcoming');
  const diary = document.getElementById('diary');
  if (!data) return;
  up.replaceChildren(...(data.upcoming.length ? data.upcoming.slice(0, 3).map(eventCard) : [emptyUpcoming()]));
  diary.replaceChildren(...(data.diary.length ? data.diary.slice(0, 3).map((p, i) => storyCard(p, TINTS[i % 3])) : [emptyDiary()]));
}

async function start() {
  paintCesFunding();
  paintKnow();
  try {
    data = await loadPublic();
  } catch (e) {
    data = { upcoming: [], diary: [] };
  }
  paintPosts();
}

document.addEventListener('langchange', () => { paintCesFunding(); paintKnow(); paintPosts(); });
start();
