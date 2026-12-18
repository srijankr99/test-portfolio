// main.js: entry point. Each behaviour lives in its own file under modules/.
import { initTheme } from './modules/theme.js';
import { initImageFallback } from './modules/image-fallback.js';
import { initNav } from './modules/nav.js';
import { initReveal } from './modules/reveal.js';
import { initIdCard } from './modules/id-card.js';
import { initIntro } from './modules/intro.js';
import { initTabs } from './modules/tabs.js';
import { initSound } from './modules/sound.js';
import { initCaseIndex } from './modules/case-index.js';
import { initCopy } from './modules/copy.js';
import { initAccordion } from './modules/accordion.js';
import { initCraft } from './modules/craft.js';
import { initContactForm } from './modules/contact-form.js';

initTheme();
initImageFallback();
initNav();
initReveal();
initIntro();
initIdCard();
initTabs();
initSound();
initCaseIndex();
initCopy();
initAccordion();
initCraft();
initContactForm();
