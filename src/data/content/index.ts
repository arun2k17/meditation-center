import siteEnUS from './locales/en-US/site.json';
import homeEnUS from './locales/en-US/pages/home.json';
import aboutEnUS from './locales/en-US/pages/about.json';
import retreatsEnUS from './locales/en-US/pages/retreats.json';
import teachingsEnUS from './locales/en-US/pages/teachings.json';
import faqEnUS from './locales/en-US/pages/faq.json';
import contactEnUS from './locales/en-US/pages/contact.json';
import supportEnUS from './locales/en-US/pages/support.json';
import siteTh from './locales/th/site.json';
import homeTh from './locales/th/pages/home.json';
import aboutTh from './locales/th/pages/about.json';
import retreatsTh from './locales/th/pages/retreats.json';
import teachingsTh from './locales/th/pages/teachings.json';
import faqTh from './locales/th/pages/faq.json';
import contactTh from './locales/th/pages/contact.json';
import supportTh from './locales/th/pages/support.json';

const contentByLocale = {
  'en-US': {
    site: siteEnUS,
    pages: {
      home: homeEnUS,
      about: aboutEnUS,
      retreats: retreatsEnUS,
      teachings: teachingsEnUS,
      faq: faqEnUS,
      contact: contactEnUS,
      support: supportEnUS,
    },
  },
  th: {
    site: siteTh,
    pages: {
      home: homeTh,
      about: aboutTh,
      retreats: retreatsTh,
      teachings: teachingsTh,
      faq: faqTh,
      contact: contactTh,
      support: supportTh,
    },
  },
} as const;

export type Locale = keyof typeof contentByLocale;

/** Select the build-time content bundle for the requested locale. */
export function getContent(locale: Locale = 'en-US') {
  return contentByLocale[locale];
}
