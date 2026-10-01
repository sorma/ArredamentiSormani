// Override at build time when the public domain changes.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  'https://arredamentisormani.francesco-sorma03.workers.dev';
const publicUrl = new URL(configuredUrl);
if (!['http:', 'https:'].includes(publicUrl.protocol) || publicUrl.pathname !== '/' || publicUrl.search || publicUrl.hash || publicUrl.username || publicUrl.password) {
  throw new Error('NEXT_PUBLIC_SITE_URL deve essere un URL http(s) senza percorso, credenziali, query o frammenti.');
}

export const site = {
  name: 'Arredamenti Sormani',
  description: 'Cucine, armadi e piani da lavoro su misura ad Asso. Consulenza, progettazione, consegna e montaggio per la tua casa.',
  url: publicUrl.origin,
};

export const contacts = {
  address: 'Via Circonvallazione 14, Asso (CO)',
  phone: '+39 335 8310617',
  tel: 'tel:+393358310617',
  email: 'arredamentisormani@virgilio.it',
  vat: '02177830136',
  mapsUrl: 'https://www.google.com/maps/place/Arredamenti+Sormani/@45.8635949,9.2733752,17z/data=!4m6!3m5!1s0x47841e510de4e4b3:0xf1bf11f74e023c0!8m2!3d45.8635912!4d9.2759501!16s%2Fg%2F1tdnvry2',
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/armadi', label: 'Armadi' },
  { href: '/cucine', label: 'Cucine' },
  { href: '/piani', label: 'Piani' },
  { href: '/prodotti', label: 'Prodotti' },
  { href: '/lavori', label: 'Lavori' },
  { href: '/contatti', label: 'Contatti' },
];

export const informationLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Termini di Servizio' },
];
