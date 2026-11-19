// PostHog Cloud EU in cookieless mode: nothing is stored in the visitor's
// browser, so no cookie banner is needed for it. In the PostHog project
// settings, turn on "Cookieless server hash mode" (Settings → Web analytics),
// otherwise unique visitors are not counted.
//
// Public pages only: the sign-in page and members' area never load it, and
// visits are never linked to members.
import { POSTHOG_KEY, POSTHOG_HOST } from './config.js';

let ph = null;

export async function initAnalytics() {
  if (!POSTHOG_KEY) return;
  const { default: posthog } = await import('posthog-js');
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    cookieless_mode: 'always',
    person_profiles: 'never',
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
  });
  // IP addresses: switch on "Discard client IP data" in the PostHog project
  // settings (new EU projects have it on by default).
  ph = posthog;

  // Clicks that match the comms purposes: any element with data-track="name".
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el && ph) ph.capture('cta_click', { cta: el.dataset.track, lang: document.documentElement.lang });
  });
}

export function track(event, props) {
  if (ph) ph.capture(event, props);
}
