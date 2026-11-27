// Funding acknowledgements. For the European Solidarity Corps (CES) we show the
// EU emblem "Funded by the European Union" (flag + text), as the CES
// communication plan requires on every public item about the project.
import { h, url } from './dom.js';
import { lang } from './i18n.js';
import { FUNDING } from './config.js';

const EU_TEXT = {
  pt: ['Financiado pela', 'União Europeia'],
  en: ['Funded by', 'the European Union'],
  es: ['Financiado por', 'la Unión Europea'],
};

// EU flag built to the official geometry: 3:2, a circle of 12 five-pointed
// stars (circle radius = 1/3 of the height, star radius = 1/18 of the height).
function euFlag() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 810 540');
  svg.setAttribute('class', 'eu-flag');
  svg.setAttribute('aria-hidden', 'true');
  const rect = document.createElementNS(NS, 'rect');
  rect.setAttribute('width', '810'); rect.setAttribute('height', '540'); rect.setAttribute('fill', '#003399');
  svg.append(rect);
  const R = 30, r = R * 0.381966;
  for (let i = 0; i < 12; i += 1) {
    const a = (i * 30 - 90) * Math.PI / 180;
    const cx = 405 + 180 * Math.cos(a), cy = 270 + 180 * Math.sin(a);
    const pts = [];
    for (let k = 0; k < 10; k += 1) {
      const rad = k % 2 ? r : R;
      const t = (k * 36 - 90) * Math.PI / 180;
      pts.push(`${(cx + rad * Math.cos(t)).toFixed(2)},${(cy + rad * Math.sin(t)).toFixed(2)}`);
    }
    const star = document.createElementNS(NS, 'polygon');
    star.setAttribute('points', pts.join(' ')); star.setAttribute('fill', '#FFCC00');
    svg.append(star);
  }
  return svg;
}

export function euEmblem() {
  const [a, b] = EU_TEXT[lang()] || EU_TEXT.pt;
  return h('span', { class: 'eu-emblem', role: 'img', 'aria-label': `${a} ${b}` },
    euFlag(), h('span', { class: 'eu-text', 'aria-hidden': 'true' }, a, h('br'), b));
}

// Emblem (or logo image) + the programme line, for any funding key.
export function fundingParts(key) {
  const f = FUNDING[key];
  if (!f) return [];
  return [
    key === 'ces' ? euEmblem() : (f.image ? h('img', { src: url(f.image), alt: '' }) : null),
    h('span', { class: 'funding-text' }, f.text[lang()] || f.text.pt),
  ].filter(Boolean);
}
