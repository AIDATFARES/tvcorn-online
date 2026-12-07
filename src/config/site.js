/**
 * TVCorn — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for TVCorn.
 */

export const site = {
  name: 'TVCorn',
  shortName: 'TVCorn',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Tvcorn', 'TVCORN', 'TV Corn', 'TVCorn IPTV', 'TV Corn IPTV', 'Tvcorn IPTV', 'TVCorn TV', 'tvcorn.online'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.tvcorn.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, big matches, movies and series in up to 4K on the screens you already own.',
  description:
    'TVCorn (also written TV Corn IPTV): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD movies and series in 4K, TV guide, 1-3 screens and 24/7 help.',
  ogImage: '/og/tvcorn-share.png',
  themeColor: '#2b2620',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello TVCorn, can you help me choose the right IPTV plan?',
  header: 'Hi TVCorn, I have a question before I order.',
  support: 'Hi TVCorn, I need some help with my setup.',
  help: (topic) => `Hi TVCorn, I read "${topic}" in your help centre and I still need a hand.`,
  installation: (device) => `Hi TVCorn, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello TVCorn, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do we continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hello TVCorn, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do we continue?`,
  channels: 'Hi TVCorn, can you check whether a few channels I watch are in your line-up?',
  category: (name) => `Hi TVCorn, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello TVCorn, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello TVCorn, I am interested in the ${credits}-credit reseller package (${price}).`
      : 'Hello TVCorn, I would like details about your reseller program.',
  resellerDemo: 'Hello TVCorn, could I see a demo of the reseller panel before buying credits?',
  footer: 'Hi TVCorn, I have a question for the team.',
};
