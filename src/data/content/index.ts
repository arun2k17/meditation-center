import siteEnUS from './locales/en-US/site.json';
import homeEnUS from './locales/en-US/pages/home.json';
import aboutEnUS from './locales/en-US/pages/about.json';
import retreatsEnUS from './locales/en-US/pages/retreats.json';
import teachingsEnUS from './locales/en-US/pages/teachings.json';
import faqEnUS from './locales/en-US/pages/faq.json';
import contactEnUS from './locales/en-US/pages/contact.json';
import supportEnUS from './locales/en-US/pages/support.json';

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
} as const;

export type Locale = keyof typeof contentByLocale;

/** Select the build-time content bundle for the requested locale. */
export function getContent(locale: Locale = 'en-US') {
  return contentByLocale[locale];
}
