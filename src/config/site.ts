export const siteConfig = {
  name: 'Novalink Technologies',
  legalName: 'Novalink Technologies',
  // Set to your uploaded file in /public (example: '/novalink-logo.svg').
  // Leave empty string to keep text/monogram fallback in navbar.
  logoSrc: '/novalink-logo-long.png',
  logoAlt: 'Novalink Technologies',
  defaultTitle: 'Novalink Technologies | Practical Systems for SME Growth and Operations',
  defaultDescription:
    'Novalink helps SMEs improve conversion, operations, and execution through websites, automation, and practical digital systems.',
  siteUrl: 'https://novalink-technologies.com',
  locale: 'en_US',
  email: 'hello@novalink-technologies.com',
  phoneDisplay: '+6 012 808 1725',
  phoneE164: '60128081725',
  city: 'Kuala Lumpur, Malaysia',
  defaultOgImage: '/og-default.svg',
};

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/novalink-technologies',
};

// WhatsApp numbers for the Atome landing pages only (the main site uses siteConfig.phoneDisplay / phoneE164).
// Add one line per number, with the country code, written the way it should appear in the footer.
// With more than one, each visitor is randomly given a number and keeps it on later visits.
const atomeWhatsAppNumbers = [
  '+6 012 808 1725',
  '+6 011 6768 5658',
  '+6 017 880 7644',
  '+6 017 904 2441',
];

export const atomeWhatsApp = atomeWhatsAppNumbers.map((display) => {
  const phoneE164 = display.replace(/\D/g, '');
  if (!/^[1-9]\d{7,14}$/.test(phoneE164)) {
    throw new Error(`Invalid Atome WhatsApp number "${display}" in src/config/site.ts: include the country code, e.g. +60 12 345 6789`);
  }
  return { display, phoneE164 };
});

if (atomeWhatsApp.length === 0) {
  throw new Error('Add at least one Atome WhatsApp number in src/config/site.ts');
}
