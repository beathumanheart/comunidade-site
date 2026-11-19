import './styles.css';
import { mountLayout } from './layout.js';
import { initAnalytics } from './analytics.js';
import { CONTACT_EMAIL } from './config.js';

mountLayout();
initAnalytics();
const a = document.getElementById('privacy-mail');
a.href = `mailto:${CONTACT_EMAIL}`;
a.textContent = CONTACT_EMAIL;
