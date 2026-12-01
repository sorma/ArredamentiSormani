# Architettura del progetto

Questo documento descrive come è organizzato il sito di Arredamenti Sormani, quali regole seguire quando lo si modifica e dove intervenire per le operazioni più comuni. Per installazione, comandi e pubblicazione vedere il [README](../README.md).

## In breve

È un sito vetrina **statico** scritto con Next.js (App Router) e React, stilizzato con **CSS Modules** e distribuito come **Cloudflare Worker** tramite l'adattatore OpenNext.

Il principio guida è separare tre cose:

| Strato | Cartella | Responsabilità |
| --- | --- | --- |
| Contenuti | `src/data/` | Cosa mostrare: testi, marchi, cataloghi, realizzazioni, recapiti, metadati SEO |
| Presentazione | `src/components/`, `src/app/` | Come mostrarlo: componenti riutilizzabili e pagine |
| Stile | `*.module.css`, `src/app/globals.css` | Aspetto di ogni pagina e componente |

Per cambiare un testo, un marchio o una foto si modificano i dati, senza toccare il JSX.

```text
src/data/*.js ──► src/app/<pagina>/page.js ──► src/components/* ──► HTML statico
                          │                          ▲
                          └── <pagina>.module.css ───┘  (passato come prop `styles`)

src/app/layout.js  avvolge ogni pagina con Navbar + Footer
src/data/pages.js  ──► metadati di ogni pagina, sitemap.xml
```

## Struttura delle cartelle

```text
src/
  app/                        Una cartella per URL (App Router)
    layout.js                 Layout radice: <html>, Navbar, Footer, metadati di base
    globals.css               Reset, variabili, animazione .page-enter
    page.js + page.module.css Home (/)
    armadi/ cucine/ piani/    Pagine di categoria, costruite con <BrandPage>
    prodotti/ lavori/         Pagine con struttura propria
    contatti/ privacy/ terms/
    sitemap.js, robots.js     Generati da src/data/pages.js e src/data/site.js
    icon.png                  Favicon
  components/
    Navbar.js        (client)  Menu desktop/mobile
    Footer.js                  Piè di pagina
    BrandPage.js               Scheletro delle pagine di categoria
    BrandSection.js            Scheda di un marchio (logo, testi, numeri, cataloghi)
    CatalogSection.js          Card dei cataloghi e dei contatti di un marchio
    BrandDisclaimer.js         Avvertenza sui marchi di terzi
    Carousel.js      (client)  Carosello circolare delle realizzazioni
  data/
    site.js                    Nome, URL pubblico, recapiti, navigazione
    pages.js                   Registro delle pagine (percorso, titolo, descrizione)
    armadi.js cucine.js piani.js   brandSections: un oggetto per marchio
    prodotti.js                Categorie della pagina /prodotti
    lavori.js                  Foto delle realizzazioni (armadi, cucine)
  lib/
    metadata.js                pageMetadata(path): metadati completi di una pagina
public/
  images/                      Immagini (WebP) e loghi
  _headers                     Header di cache per gli asset statici su Cloudflare
tests/site.spec.mjs            Test Playwright
docs/                          Documentazione
```

L'alias `@/` punta a `src/` (vedi `jsconfig.json`): `import { site } from '@/data/site'`.

## Regole della struttura

1. **I contenuti stanno in `src/data/`.** Le pagine contengono solo i testi propri della pagina, come l'hero. Tutto ciò che si ripete o che può cambiare (marchi, foto, recapiti, link) va nei dati.
2. **Navbar e Footer sono solo in `layout.js`.** Ogni pagina restituisce un unico elemento `<main>` (o un contenitore che lo include) senza header né footer. I test verificano che ci sia esattamente un `header`, un `main`, un `footer` e un `h1` per pagina.
3. **Ogni pagina è registrata in `src/data/pages.js`** ed esporta `export const metadata = pageMetadata('/percorso')`. Se il percorso non è registrato, `pageMetadata` lancia un errore in fase di build.
4. **Server Components per default.** Si usa `'use client'` solo per vera interattività (oggi solo `Navbar` e `Carousel`). Ogni pagina deve restare leggibile con JavaScript disattivato.
5. **Uno stile per file.** Ogni pagina e ogni componente ha il proprio `.module.css`. In `globals.css` vanno solo il reset, le variabili globali e le utility condivise (per esempio `.page-enter`).
6. **I componenti condivisi ricevono lo stile dalla pagina.** `BrandPage`, `BrandSection` e `CatalogSection` non hanno un CSS proprio: usano i nomi di classe del modulo passato in `styles`. Così armadi, cucine e piani condividono il markup ma hanno ciascuna il proprio aspetto.
7. **Nessun fragment inutile.** Si usa `<>…</>` solo quando servono davvero più elementi fratelli.

## Componenti

### `BrandPage`
Scheletro comune di `/armadi`, `/cucine` e `/piani`:

```jsx
<BrandPage
  styles={styles}                 // CSS Module della pagina
  brands={brandSections}          // da src/data/<categoria>.js
  title={<>Riga 1<br />Riga 2</>}
  subtitle="Testo dell'hero"
/>
```

Mostra l'hero, una `BrandSection` per marchio (il logo del primo è caricato con `priority`) e la `BrandDisclaimer`.

### `BrandSection` / `CatalogSection`
Mostrano un singolo marchio. Il CSS Module passato deve definire queste classi: `brandSection`, `brandIntro`, `brandLogoWrap`, `brandLogo`, `brandContent`, `brandEyebrow`, `brandTitle`, `brandText`, `featureList`, `featureItem`, `featureDot`, `brandActions`, `primaryLink`, `secondaryLink`, `brandStats`, `statCard`, `statValue`, `statLabel`, `brandNote`, `catalogSection`, `catalogHeading`, `catalogGrid`, `catalogCard`, `catalogCardAccent`, `catalogIcon`, `catalogIconAccent`, `catalogBody`, `catalogBrand`, `catalogTitle`, `catalogDesc`, `catalogFooter`, `catalogCta`, `catalogCtaAccent`. `BrandPage` richiede in più `pageWrapper`, `container`, `hero`, `title`, `subtitle` e `disclaimer`.

### `Carousel` (client)
Riceve `items` (`{ titolo, descrizione, img }`), `label` (nome accessibile della regione) ed `eyebrow`. Per lo scorrimento infinito duplica l'ultima slide all'inizio e la prima alla fine. Rispetta `prefers-reduced-motion`.

### `Navbar` (client)
Legge `navigation` e `contacts` da `site.js`. Il menu mobile si chiude con Escape, al ridimensionamento oltre 900 px e a ogni cambio di pagina (il componente interno viene rimontato con `key={pathname}`).

## Formato dei dati

### Marchio (`brandSections` in `armadi.js`, `cucine.js`, `piani.js`)

```js
{
  nome: 'Elli',                      // usato anche come key React
  titolo: 'Elli Armadi',             // facoltativo, altrimenti si usa nome
  logo: '/images/Elli.webp',
  alt: 'Logo Elli',
  testo1: '…', testo2: '…',
  punti: ['…', '…'],                 // elenco puntato
  stats: [{ valore: '…', label: '…' }],
  nota: '…',
  linkBrand: 'https://…',            // pulsante "Scopri il brand"
  cataloghi: [
    { titolo, descrizione, link, esterno: true },   // link esterno, nuova scheda
    { titolo, descrizione, link: '/contatti', esterno: false },
  ],
}
```

Tutti e tre i file esportano `brandSections`, un array anche quando c'è un solo marchio.

### Pagina (`pages.js`)

```js
{ path: '/armadi', title: 'Armadi su misura', description: '…' }
```

Il titolo diventa `Armadi su misura | Arredamenti Sormani`, tranne la home, che usa il titolo assoluto.

## SEO e dominio

- `site.url` arriva da `NEXT_PUBLIC_SITE_URL`, letto **in fase di build**. Se la variabile non è impostata vale il dominio `workers.dev`. Il valore viene validato: deve essere un'origine http(s) senza percorso.
- `pageMetadata()` genera title, description, canonical, Open Graph e Twitter Card.
- `sitemap.js` elenca tutte le voci di `pages.js`, e `robots.js` punta alla sitemap.

## Stile

- **CSS Modules** per tutto. Non c'è un framework CSS.
- `globals.css` contiene un reset (equivalente al preflight di Tailwind) dentro `@layer reset`. Essendo in un cascade layer, qualsiasi regola dei moduli lo sovrascrive a prescindere dalla specificità.
- Le animazioni d'ingresso usano la classe globale `.page-enter`, disattivata con `prefers-reduced-motion: reduce`.
- Le icone vengono da `lucide-react`. I font sono di sistema, nessun font esterno.

## Build e distribuzione

```text
next build ──► .next/ ──► opennextjs-cloudflare build ──► .open-next/ ──► wrangler deploy
```

- Tutte le pagine sono prerenderizzate come contenuto statico.
- `wrangler.jsonc` definisce il Worker `arredamentisormani`, con gli asset statici sul binding `ASSETS`.
- `images.unoptimized: true`: le immagini sono servite così come sono, già in WebP. Il binding `IMAGES` è configurato ma non viene usato.

## Qualità

- `npm run check` esegue lint, build e test.
- I test Playwright (`tests/site.spec.mjs`) verificano, per ogni pagina e senza JavaScript: struttura (un header, main, footer, h1), titolo, canonical, Open Graph, link del footer e caricamento delle immagini. Verificano anche sitemap e robots, il menu mobile e il carosello, con e senza movimento ridotto.
- GitHub Actions esegue `npm run check` a ogni push e pull request.

> L'elenco `routes` nei test duplica volutamente `pages.js`: è un controllo indipendente. Quando si aggiunge una pagina vanno aggiornati entrambi.

## Operazioni comuni

**Modificare testi, foto o recapiti.** Intervenire sul file in `src/data/`: `site.js` per recapiti e menu, `lavori.js` per le foto delle realizzazioni.

**Aggiungere un marchio a una categoria esistente.**
1. Copiare il logo in `public/images/` (preferibilmente WebP).
2. Aggiungere un oggetto a `brandSections` nel file della categoria.
3. Aggiungere il logo alla categoria in `src/data/prodotti.js`.

**Aggiungere una pagina.**
1. Creare `src/app/<percorso>/page.js` e `<percorso>.module.css`.
2. Registrare la pagina in `src/data/pages.js`.
3. Esportare `metadata = pageMetadata('/<percorso>')` e restituire un `<main>` con un solo `<h1>`.
4. Se serve, aggiungerla a `navigation` o `informationLinks` in `site.js`.
5. Aggiungerla a `routes` in `tests/site.spec.mjs` ed eseguire `npm run check`.

**Aggiungere una pagina di categoria con marchi.** Come sopra, ma con `src/data/<categoria>.js` che esporta `brandSections` e una pagina che usa `<BrandPage>`. Conviene partire dal CSS Module di una categoria esistente, perché deve definire le classi elencate sopra.

**Cambiare dominio.** Impostare `NEXT_PUBLIC_SITE_URL` nell'ambiente di build (anche su Cloudflare), poi ricostruire e ridistribuire.
