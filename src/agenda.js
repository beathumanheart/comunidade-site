import './styles.css';
import { mountLayout } from './layout.js';
import { initAnalytics } from './analytics.js';
import { loadPublic } from './posts.js';
import { eventCard, storyCard, emptyUpcoming, emptyDiary, newsletterCard, TINTS } from './cards.js';

mountLayout();
initAnalytics();

let data = null;
function paint() {
  document.getElementById('newsletter').replaceChildren(newsletterCard());
  if (!data) return;
  document.getElementById('upcoming').replaceChildren(...(data.upcoming.length ? data.upcoming.map(eventCard) : [emptyUpcoming()]));
  document.getElementById('diary').replaceChildren(...(data.diary.length ? data.diary.map((p, i) => storyCard(p, TINTS[i % 3])) : [emptyDiary()]));
}

(async () => {
  try { data = await loadPublic(); } catch (e) { data = { upcoming: [], diary: [] }; }
  paint();
})();
document.addEventListener('langchange', paint);
paint();
