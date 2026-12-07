// Site settings. Secrets never go here: the Supabase and PostHog keys below are
// public browser keys, set as GitHub repository variables (see README).

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
export const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY || '';
export const POSTHOG_HOST = 'https://eu.i.posthog.com'; // PostHog Cloud EU (Frankfurt)
// Read-only PostHog dashboard link shown to members under "Visitas".
export const POSTHOG_DASHBOARD_URL = import.meta.env.VITE_POSTHOG_DASHBOARD_URL || '';

export const CONTACT_EMAIL = 'correiodobea@gmail.com';
// Brevo (Bosque account) hosted sign-up form, double opt-in, list "Newsletter Bosque das Avelas".
export const NEWSLETTER_FORM_URL = 'https://d9814ec1.sibforms.com/serve/MUIFADjF22wNtEosq149b5BHD7GiLXPPIcp88WuAHZP5H5XK5Kj3NmgF7snMF3bg-UEX2P_oDNeAkf5YduWDdOpuY-WGQ-Bsz4b6KBc4lKqeE3rFyMHzBnsDI4UV1ramjVigioSdh8pJmhRrLOHUVdc3M130p2l65y8yuYRpAZYTO40LPqiEt47f1TPqXCUpwEW86KO3uvMzlFRLmw==';
export const EVENTS_EMAIL = 'descalcas@gmail.com';

export const SOCIAL = {
  instagram: 'https://www.instagram.com/bosque.das.avelas/',
  facebook: 'https://www.facebook.com/bosquedasavelas/',
  youtube: 'https://www.youtube.com/@bosqueescolaavelas8450',
};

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
    image: null, // the EU emblem is drawn in code: see src/funding.js
    // "Financiado pela União Europeia" as in the CES communication plan.
    text: {
      pt: 'Voluntariado no âmbito do Corpo Europeu de Solidariedade.',
      en: 'Volunteering under the European Solidarity Corps.',
      es: 'Voluntariado en el marco del Cuerpo Europeo de Solidaridad.',
    },
  },
};

export const PLACES = {
  quinta: { name: 'Quinta das Avelãs', area: 'Portagem, Marvão', map: 'https://www.openstreetmap.org/search?query=Portagem%2C%20Marv%C3%A3o' },
  beira: { name: 'Estação da Beirã', area: 'Beirã, Marvão', map: 'https://www.openstreetmap.org/search?query=Beir%C3%A3%2C%20Marv%C3%A3o' },
};
