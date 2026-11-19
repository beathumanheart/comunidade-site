// Site settings. Secrets never go here: the Supabase and PostHog keys below are
// public browser keys, set as GitHub repository variables (see README).

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
export const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY || '';
export const POSTHOG_HOST = 'https://eu.i.posthog.com'; // PostHog Cloud EU (Frankfurt)
// Read-only PostHog dashboard link shown to members under "Visitas".
export const POSTHOG_DASHBOARD_URL = import.meta.env.VITE_POSTHOG_DASHBOARD_URL || '';

export const CONTACT_EMAIL = 'correiodobea@gmail.com';
export const EVENTS_EMAIL = 'descalcas@gmail.com';

export const SOCIAL = {
  instagram: 'https://www.instagram.com/bosque_escola_avelas/',
  facebook: 'https://www.facebook.com/BosqueEscolaAvelas/',
  youtube: 'https://www.youtube.com/@bosqueescolaavelas8450',
};

export const CES_INFO_URL = 'https://descalcas.blogspot.com/p/ces-corpo-europeu-de-solidariedade.html';

// Mandatory funding acknowledgements, added automatically to an event or story
// when its "funded project" field is set. Wording from the comms handbook
// (funded-projects/). Put the official logo files in public/funding/ and set
// the file names here; until then only the sentence is shown.
export const FUNDING = {
  enraizar: {
    image: null, // e.g. 'funding/enraizar-cofinanciamento.png' (official co-financing bar, unaltered)
    text: {
      pt: 'Operação cofinanciada pela União Europeia através do Programa Alentejo 2030 (FSE+).',
      en: 'Operation co-financed by the European Union through the Alentejo 2030 Programme (ESF+).',
      es: 'Operación cofinanciada por la Unión Europea a través del Programa Alentejo 2030 (FSE+).',
    },
  },
  ces: {
    image: null, // e.g. 'funding/eu-emblem.png'
    // TO CONFIRM with Descalças comms: "Financiado" or "Cofinanciado" (check the grant agreement).
    text: {
      pt: 'Corpo Europeu de Solidariedade — financiado pela União Europeia.',
      en: 'European Solidarity Corps — funded by the European Union.',
      es: 'Cuerpo Europeo de Solidaridad — financiado por la Unión Europea.',
    },
  },
};

export const PLACES = {
  quinta: { name: 'Quinta das Avelãs', area: 'Portagem, Marvão', map: 'https://www.openstreetmap.org/search?query=Portagem%2C%20Marv%C3%A3o' },
  beira: { name: 'Estação da Beirã', area: 'Beirã, Marvão', map: 'https://www.openstreetmap.org/search?query=Beir%C3%A3%2C%20Marv%C3%A3o' },
};
