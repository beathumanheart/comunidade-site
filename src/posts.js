// Events and diary stories: loading, status and text helpers.
import { supabase } from './supabase.js';
import { lang } from './i18n.js';

// Shown only while Supabase is not connected, so the preview has real content.
// Facts from the Mergulho de Outono 2026 page on the current site.
const SAMPLE = [
  {
    id: 'mergulho-outono-2026',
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

export async function loadNotice() {
  if (!supabase) return null;
  const { data } = await supabase.from('settings').select('value').eq('key', 'notice').maybeSingle();
  return data?.value || null;
}

// Only http(s) links are ever put in an href or src.
export function safeUrl(u) {
  if (!u || !String(u).trim()) return null;
  try {
    const url = new URL(u, window.location.href);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch (e) {
    return null;
  }
}
