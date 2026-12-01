const highlights = [
  'Cucine su misura Made in Italy',
  'Design contemporaneo e classico',
  'Ricerca su materiali e meccanismi',
  'Attenzione alla sostenibilità',
];

const numbers = [
  { value: '1984', label: 'Inizio del percorso Arredo3' },
  { value: '300+', label: 'Persone coinvolte in azienda' },
  { value: '50+', label: 'Paesi raggiunti nel mondo' },
  { value: '600+', label: 'Finiture disponibili' },
];

const cataloghi = [
  {
    titolo: 'Collezioni cucine',
    descrizione:
      "Scopri tutte le linee Arredo3: moderne, classiche, minimal e su misura, con un'ampia scelta di finiture e sistemi di apertura.",
    link: 'https://www.arredo3.com/kitchens',
    esterno: true,
  },
  {
    titolo: 'Richiedi una consulenza',
    descrizione:
      'Contattaci per fissare un appuntamento in showroom, ricevere materiali aggiornati e avviare il tuo progetto cucina personalizzato.',
    link: '/contatti',
    esterno: false,
  },
];

const arredo3 = {
  nome: 'Arredo3',
  titolo: 'Arredo3 Cucine',
  logo: '/images/Arredo3.webp',
  alt: 'Logo Arredo3',
  testo1: "Arredo3 realizza cucine su misura Made in Italy dal 1984 e produce interamente a Scorzè, in provincia di Venezia, sviluppando soluzioni moderne e classiche con una forte attenzione alla cultura del design.",
  testo2: "L'azienda dichiara inoltre un approccio orientato a ricerca su materiali e meccanismi, innovazione produttiva e sostenibilità, anche attraverso l'uso di fonti energetiche rinnovabili.",
  punti: highlights,
  stats: numbers.map(({ value, label }) => ({ valore: value, label })),
  nota: "Arredo3 presenta anche un'offerta molto ampia in termini di personalizzazione, con oltre 600 finiture, 22 stili di anta, 8 sistemi di apertura e una linea sostenibile dedicata chiamata Gaia.",
  linkBrand: 'https://www.arredo3.com/company',
  cataloghi,
};

// Un elemento per marchio, nello stesso formato di armadi.js e piani.js.
export const brandSections = [arredo3];
