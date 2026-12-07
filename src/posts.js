// Events and diary stories: loading, status and text helpers.
import { supabase } from './supabase.js';
import { lang } from './i18n.js';
import { url } from './dom.js';

// Shown only while Supabase is not connected, so the preview has real content.
// Once Supabase is connected, add these through the members' area instead.
// Facts from the Mergulho de Outono 2026 page on the current site.
const SAMPLE = [
  {
    id: 'voluntarias-ces',
    slug: 'conheca-as-nossas-voluntarias',
    kind: 'story',
    status: 'published',
    starts_on: '2026-11-27',
    ends_on: null,
    place: 'quinta',
    place_other: null,
    signup_url: null,
    funding: 'ces',
    image_url: 'img/diary/voluntarias-ces.webp',
    i18n: {
      pt: {
        title: 'Conheça as nossas voluntárias',
        image_alt: 'Colagem com fotografias de seis voluntárias do Corpo Europeu de Solidariedade na quinta: Francesca, Paiju, Belén, Irini, Chiara C. e Eleni.',
        summary: 'Desde 2022, jovens do Corpo Europeu de Solidariedade vivem e aprendem connosco na quinta. Ano a ano, quem passou por cá.',
        body: 'Em 2022, a Descalças, Cooperativa Integral recebeu a sua primeira voluntária do Corpo Europeu de Solidariedade. Desde então acolhe três voluntárias por ano, cada uma com as suas tarefas e projetos. Participam nas atividades pedagógicas com as crianças e em projetos parceiros, como a Maria d’Alegria, as Férias na Quinta e a Cantina Social, e aprendem sobre forest school, regeneração da natureza, sustentabilidade, alimentação e cultura.\n\nAs voluntárias, ano a ano:\n2025/2026: Marie, Martina e Chiara C.\n2024/2025: Chiara C., Ilaria e Eleni\n2023/2024: Belén, Irini e Chiara\n2022/2023: Francesca, Paiju e Zoë\n\nAs primeiras três, nas suas palavras:\n\nFrancesca (Itália) foi a primeira a chegar, em março de 2022. Cuidou da quinta com jardinagem, construção e pintura, acompanhou a Maria d’Alegria nos espetáculos como técnica e cenógrafa e, de vez em quando, trabalhou com as crianças. «Ser voluntária, para mim, é ter vontade de mudar as coisas para melhor, ajudar e deixar uma marca.»\n\nPaiju (Finlândia) chegou em setembro de 2022 e trabalhou sobretudo com o grupo dos mais pequenos: apoiou os educadores, planeou atividades e fez brinquedos artesanais. «Sinto que a comunidade me dá espaço para crescer e aprender, e oferece apoio quando preciso.»\n\nZoë (Dinamarca) chegou em janeiro de 2023 e acompanhou o grupo dos mais velhos do início ao fim do dia, planeando as suas próprias atividades. «És parte de uma comunidade, uma espécie de família onde as pessoas se preocupam umas com as outras.»\n\nObrigada, voluntárias, pela vossa generosidade e dedicação. A comunidade não seria a mesma sem vocês.\n\nOs pontos de vista e as opiniões expressas são as do(s) autor(es) e não refletem necessariamente a posição da União Europeia ou da Agência Nacional Erasmus+ Juventude/Desporto e Corpo Europeu de Solidariedade. Nem a União Europeia nem a autoridade que concede a subvenção podem ser tidas como responsáveis por essas opiniões.',
      },
      en: {
        title: 'Meet our volunteers',
        image_alt: 'Collage of six European Solidarity Corps volunteers at the farm: Francesca, Paiju, Belén, Irini, Chiara C. and Eleni.',
        summary: 'Since 2022, young people from the European Solidarity Corps have lived and learned with us at the farm. Here is who has joined us, year by year.',
        body: 'In 2022, Descalças, Cooperativa Integral welcomed its first European Solidarity Corps volunteer. Since then it hosts three volunteers a year, each with her own tasks and projects. They take part in the learning activities with the children and in partner projects such as Maria d’Alegria, Férias na Quinta and the Cantina Social, and learn about forest school, nature regeneration, sustainability, food and culture.\n\nOur volunteers, year by year:\n2025/2026: Marie, Martina and Chiara C.\n2024/2025: Chiara C., Ilaria and Eleni\n2023/2024: Belén, Irini and Chiara\n2022/2023: Francesca, Paiju and Zoë\n\nThe first three, in their own words:\n\nFrancesca (Italy) was the very first to arrive, in March 2022. She looked after the farm through gardening, building and painting, joined Maria d’Alegria’s shows as technician and set designer, and from time to time worked with the children. “For me, volunteering means wanting to change things for the better, to help and to leave a mark.”\n\nPaiju (Finland) arrived in September 2022 and worked mostly with the youngest group: she supported the educators, planned activities and made handmade toys. “I feel the community gives me space to grow and learn, and support when I need it.”\n\nZoë (Denmark) arrived in January 2023 and stayed with the older group from the start to the end of the day, planning her own activities. “You are part of a community, a kind of family where people care about each other.”\n\nThank you, volunteers, for your generosity and dedication. The community would not be the same without you.\n\nViews and opinions expressed are those of the author(s) only and do not necessarily reflect those of the European Union or the National Agency Erasmus+ Youth/Sport and European Solidarity Corps. Neither the European Union nor the granting authority can be held responsible for them.',
      },
      es: {
        title: 'Conoce a nuestras voluntarias',
        image_alt: 'Collage con fotos de seis voluntarias del Cuerpo Europeo de Solidaridad en la finca: Francesca, Paiju, Belén, Irini, Chiara C. y Eleni.',
        summary: 'Desde 2022, jóvenes del Cuerpo Europeo de Solidaridad viven y aprenden con nosotros en la finca. Año a año, quién ha pasado por aquí.',
        body: 'En 2022, Descalças, Cooperativa Integral recibió a su primera voluntaria del Cuerpo Europeo de Solidaridad. Desde entonces acoge a tres voluntarias al año, cada una con sus propias tareas y proyectos. Participan en las actividades pedagógicas con los niños y en proyectos asociados, como Maria d’Alegria, Férias na Quinta y la Cantina Social, y aprenden sobre forest school, regeneración de la naturaleza, sostenibilidad, alimentación y cultura.\n\nNuestras voluntarias, año a año:\n2025/2026: Marie, Martina y Chiara C.\n2024/2025: Chiara C., Ilaria y Eleni\n2023/2024: Belén, Irini y Chiara\n2022/2023: Francesca, Paiju y Zoë\n\nLas tres primeras, en sus propias palabras:\n\nFrancesca (Italia) fue la primera en llegar, en marzo de 2022. Cuidó de la finca con jardinería, construcción y pintura, acompañó a Maria d’Alegria en sus espectáculos como técnica y escenógrafa y, de vez en cuando, trabajó con los niños. «Para mí, ser voluntaria es tener ganas de cambiar las cosas a mejor, ayudar y dejar huella.»\n\nPaiju (Finlandia) llegó en septiembre de 2022 y trabajó sobre todo con el grupo de los más pequeños: apoyó a los educadores, planificó actividades e hizo juguetes artesanales. «Siento que la comunidad me da espacio para crecer y aprender, y apoyo cuando lo necesito.»\n\nZoë (Dinamarca) llegó en enero de 2023 y acompañó al grupo de los mayores de principio a fin del día, planificando sus propias actividades. «Eres parte de una comunidad, una especie de familia donde la gente se preocupa por los demás.»\n\nGracias, voluntarias, por vuestra generosidad y dedicación. La comunidad no sería la misma sin vosotras.\n\nLos puntos de vista y opiniones expresados son únicamente los del autor o autores y no reflejan necesariamente los de la Unión Europea ni los de la Agencia Nacional Erasmus+ Juventud/Deporte y Cuerpo Europeo de Solidaridad. Ni la Unión Europea ni la autoridad otorgante pueden ser consideradas responsables de ellos.',
      },
    },
    updated_at: '2026-11-27T22:00:00Z',
  },
  {
    id: 'mergulho-outono-2026',
    slug: 'mergulho-de-outono-2026',
    kind: 'event',
    status: 'published',
    starts_on: '2026-11-07',
    ends_on: '2026-11-08',
    place: 'quinta',
    place_other: null,
    signup_url: null,
    funding: 'enraizar',
    image_url: null,
    i18n: {
      pt: {
        title: 'Mergulho de Outono 2026',
        summary: 'Dois dias de aprendizagem experiencial na natureza: brincar, observar e sentir-se bem ao ar livre, mesmo com mau tempo.',
        body: 'Sentidos e orientação; ouvir os ritmos naturais; os quatro elementos no outono; plantas e cogumelos para os mais pequenos; land art, abrigos e fogo.\n\nOrganização: Descalças – Cooperativa Integral, com a Comunidade de Aprendizagem, no âmbito do projeto Enraizar no Interior.',
        audience: 'Educadores, professores, famílias, profissionais de saúde e amantes da natureza',
        price: '135 € até 16 out · 160 € até 30 out · −10% em grupo',
      },
      en: {
        title: 'Autumn Dive 2026',
        summary: 'Two days of hands-on learning in nature: playing, observing and feeling good outdoors, even in bad weather.',
        body: 'The senses and finding your way; listening to natural rhythms; the four elements in autumn; plants and mushrooms for the youngest; land art, shelters and fire.\n\nOrganised by Descalças – Cooperativa Integral with the Learning Community, as part of the Enraizar no Interior project.',
        audience: 'Educators, teachers, families, health professionals and nature lovers',
        price: '€135 until 16 Oct · €160 until 30 Oct · 10% off for groups',
      },
      es: {
        title: 'Inmersión de Otoño 2026',
        summary: 'Dos días de aprendizaje vivencial en la naturaleza: jugar, observar y sentirse bien al aire libre, incluso con mal tiempo.',
        body: 'Sentidos y orientación; escuchar los ritmos naturales; los cuatro elementos en otoño; plantas y setas para los más pequeños; land art, refugios y fuego.\n\nOrganiza: Descalças – Cooperativa Integral, con la Comunidad de Aprendizaje, en el marco del proyecto Enraizar no Interior.',
        audience: 'Educadores, profesores, familias, profesionales de la salud y amantes de la naturaleza',
        price: '135 € hasta el 16 oct · 160 € hasta el 30 oct · −10 % en grupo',
      },
    },
    updated_at: '2026-11-08T18:00:00Z',
  },
];

export const usingSample = !supabase;

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Text in the current language, falling back to Portuguese.
export function text(post, field) {
  const l = lang();
  const v = post.i18n?.[l]?.[field];
  if (v && String(v).trim()) return v;
  return post.i18n?.pt?.[field] || '';
}

export function isTranslated(post) {
  const l = lang();
  return l === 'pt' || Boolean(post.i18n?.[l]?.title);
}

// 'open' | 'upcoming' | 'done' for events; null for stories.
export function eventStatus(post) {
  if (post.kind !== 'event') return null;
  const end = post.ends_on || post.starts_on;
  if (end && end < todayIso()) return 'done';
  return post.signup_url ? 'open' : 'upcoming';
}

export function sortDate(post) {
  return post.ends_on || post.starts_on || (post.updated_at || '').slice(0, 10);
}

// Published posts, split into what is coming and the diary.
export async function loadPublic() {
  let rows;
  if (!supabase) {
    rows = SAMPLE;
  } else {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('starts_on', { ascending: true, nullsFirst: false });
    if (error) throw error;
    rows = data;
  }
  const upcoming = rows
    .filter((p) => p.kind === 'event' && eventStatus(p) !== 'done')
    .sort((a, b) => (a.starts_on || '').localeCompare(b.starts_on || ''));
  const diary = rows
    .filter((p) => p.kind === 'story' || eventStatus(p) === 'done')
    .sort((a, b) => sortDate(b).localeCompare(sortDate(a)));
  return { upcoming, diary };
}

export async function loadOne(id) {
  if (!supabase) return SAMPLE.find((p) => p.id === id) || null;
  const { data, error } = await supabase.from('posts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

// Readable addresses: /diario/<slug> for stories, /agenda/<slug> for events.
// The database gives each post its slug (see supabase/schema.sql, section 2b).
// Posts without one yet keep the old evento.html?id=… address, which also keeps working.
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function postPath(post) {
  if (post.slug && SLUG_RE.test(post.slug)) return `${post.kind === 'event' ? 'agenda' : 'diario'}/${post.slug}`;
  return `evento.html?id=${encodeURIComponent(post.id)}`;
}

export const postUrl = (post) => url(postPath(post));

export async function loadBySlug(slug) {
  if (!SLUG_RE.test(slug)) return null;
  if (!supabase) return SAMPLE.find((p) => p.slug === slug) || null;
  const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).maybeSingle();
  if (error) throw error;
  return data;
}

export async function loadNotice() {
  if (!supabase) return null;
  const { data } = await supabase.from('settings').select('value').eq('key', 'notice').maybeSingle();
  return data?.value || null;
}

// Only http(s) links are ever put in an href or src.
export function safeUrl(u) {
  if (!u || !String(u).trim()) return null;
  try {
    // Relative paths (e.g. 'img/diary/x.webp') resolve against the site root,
    // so they work on every page, including the members' area.
    const url = new URL(u, new URL(import.meta.env.BASE_URL, window.location.origin));
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch (e) {
    return null;
  }
}
