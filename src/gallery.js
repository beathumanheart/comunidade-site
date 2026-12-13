// Photo carousels on the homepage. Each <div data-gallery="name"> becomes a
// swipeable, scroll-snapping slideshow with arrows, dots and keyboard support.
// Photos live in public/img/gallery/<name>/<name>-<n>-<800|1600>.webp
// (resized, metadata stripped). No children's faces: see photos.note.
import { h, url } from './dom.js';
import { lang } from './i18n.js';

const A = (pt, en, es) => ({ pt, en, es });

export const GALLERIES = {
  forest: [
    A('Redes de descanso entre as oliveiras', 'Hammocks among the olive trees', 'Hamacas entre los olivos'),
    A('Brincar na lama à chuva', 'Playing in the mud in the rain', 'Jugar en el barro bajo la lluvia'),
    A('Visita às ovelhas da quinta', 'Visiting the farm sheep', 'Visita a las ovejas de la finca'),
    A('Construir uma tenda de ramos', 'Building a tipi from branches', 'Construir un tipi con ramas'),
  ],
  hands: [
    A('Escolher azeitonas', 'Sorting olives', 'Escoger aceitunas'),
    A('Mãos na massa', 'Hands in the dough', 'Manos en la masa'),
    A('Tecer com lã e fio', 'Weaving with wool and yarn', 'Tejer con lana e hilo'),
    A('Velas de cera de abelha', 'Beeswax candles', 'Velas de cera de abeja'),
    A('Esculpir sabão', 'Carving soap', 'Tallar jabón'),
    A('Decalque da casca de uma árvore', 'Bark rubbing on a tree', 'Calco de la corteza de un árbol'),
    A('Pegadas de animais', 'Animal tracks', 'Huellas de animales'),
    A('Trabalho na horta', 'Working in the garden', 'Trabajo en el huerto'),
    A('Barro na árvore', 'Clay on the tree', 'Barro en el árbol'),
  ],
  shelters: [
    A('Círculo de troncos sob as árvores', 'A circle of logs under the trees', 'Círculo de troncos bajo los árboles'),
    A('A cúpula geodésica entre as árvores', 'The geodesic dome among the trees', 'La cúpula geodésica entre los árboles'),
    A('Bancos e cabides de madeira à entrada da cabana', 'Wooden benches and coat hooks at the cabin entrance', 'Bancos y percheros de madera a la entrada de la cabaña'),
    A('Estação de Marvão-Beira', 'Marvão-Beira railway station', 'Estación de Marvão-Beira'),
  ],
  marvao: [
    A('Albufeira perto de Marvão', 'Reservoir near Marvão', 'Embalse cerca de Marvão'),
  ],
};

const LABELS = {
  prev: A('Foto anterior', 'Previous photo', 'Foto anterior'),
  next: A('Foto seguinte', 'Next photo', 'Foto siguiente'),
  go: A('Ir para a foto', 'Go to photo', 'Ir a la foto'),
};
const L = (o) => o[lang()] || o.pt;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function arrow(dir) {
  const d = dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', d);
  svg.append(p);
  return svg;
}

function mount(box) {
  const name = box.dataset.gallery;
  const items = GALLERIES[name];
  if (!items?.length) return;
  const many = items.length > 1;

  const slides = items.map((alt, i) => {
    const base = url(`img/gallery/${name}/${name}-${i + 1}`);
    return h('div', { class: 'car-slide', role: many ? 'group' : null, 'aria-roledescription': many ? 'slide' : null },
      h('img', {
        src: `${base}-800.webp`,
        srcset: `${base}-800.webp 800w, ${base}-1600.webp 1600w`,
        sizes: box.dataset.sizes || '(max-width: 700px) 100vw, 33vw',
        alt: L(alt),
        loading: i === 0 ? 'eager' : 'lazy',
        decoding: 'async',
        draggable: 'false',
      }));
  });
  const track = h('div', { class: 'car-track', tabindex: many ? '0' : null }, slides);
  box.replaceChildren(track);
  box.classList.add('carousel');
  if (!many) return;

  box.setAttribute('role', 'region');
  box.setAttribute('aria-roledescription', 'carousel');
  const prev = h('button', { class: 'car-btn car-prev', type: 'button' }, arrow('prev'));
  const next = h('button', { class: 'car-btn car-next', type: 'button' }, arrow('next'));
  const dots = items.map((_, i) => h('button', { class: 'car-dot', type: 'button' }));
  box.append(prev, next, h('div', { class: 'car-dots' }, dots));

  let index = 0;
  const go = (i) => {
    index = (i + items.length) % items.length;
    track.scrollTo({ left: index * track.clientWidth, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  const paint = () => {
    dots.forEach((d, i) => {
      d.setAttribute('aria-current', i === index ? 'true' : 'false');
      d.setAttribute('aria-label', `${L(LABELS.go)} ${i + 1}/${items.length}`);
    });
    prev.setAttribute('aria-label', L(LABELS.prev));
    next.setAttribute('aria-label', L(LABELS.next));
    slides.forEach((s, i) => {
      s.setAttribute('aria-label', `${i + 1}/${items.length}`);
      s.querySelector('img').alt = L(items[i]);
    });
  };

  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
  });

  // Keep dots in sync with swipes and trackpad scrolling.
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (i !== index) { index = i; paint(); }
    });
  }, { passive: true });
  // Stay on the same photo when the window is resized or rotated.
  new ResizeObserver(() => { track.scrollLeft = index * track.clientWidth; }).observe(track);

  document.addEventListener('langchange', paint);
  paint();
}

export function mountGalleries(root = document) {
  root.querySelectorAll('[data-gallery]').forEach(mount);
}
