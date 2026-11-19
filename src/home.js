import './styles.css';
import { mountLayout } from './layout.js';
import { initAnalytics } from './analytics.js';
import { lang } from './i18n.js';
import { h } from './dom.js';
import { loadPublic } from './posts.js';
import { eventCard, storyCard, emptyUpcoming, emptyDiary, TINTS } from './cards.js';
import { CONTACT_EMAIL, CES_INFO_URL, FUNDING, PLACES } from './config.js';

mountLayout();
initAnalytics();

const mail = (subject) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
document.getElementById('families-mail').href = mail('Conhecer o projeto');
document.getElementById('door-partners').href = mail('Projetos semelhantes e parcerias');
document.getElementById('door-local').href = mail('Voluntariado local');
document.getElementById('apoiar').href = mail('Apoiar o projeto');
document.getElementById('door-ces').href = CES_INFO_URL;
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
  try {
    data = await loadPublic();
  } catch (e) {
    data = { upcoming: [], diary: [] };
  }
  paintPosts();
}

document.addEventListener('langchange', () => { paintCesFunding(); paintPosts(); });
start();
