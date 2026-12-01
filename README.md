# Arredamenti Sormani

Sito vetrina realizzato con Next.js App Router, React e CSS Modules. Le pagine sono renderizzate sul server; solo il menu di navigazione e i caroselli richiedono JavaScript per le interazioni. I contenuti delle pagine restano visibili anche senza JavaScript.

Architettura, regole della struttura e operazioni comuni sono descritte in [docs/ARCHITETTURA.md](docs/ARCHITETTURA.md).

## Avvio locale

Prerequisiti: Node.js 22 o successivo e npm.

```sh
npm ci
npm run dev
```

Aprire http://localhost:3000. Su PowerShell, se le policy bloccano `npm.ps1`, usare `npm.cmd` e `npx.cmd` al posto di `npm` e `npx`.

## Struttura

```text
src/
  app/          Pagine, layout comune, stili delle pagine, sitemap e robots
  components/   Navbar, Footer, Carousel, BrandPage, BrandSection, CatalogSection e BrandDisclaimer
  data/         Marchi, cataloghi, categorie, realizzazioni, recapiti e navigazione
  lib/          Generazione dei metadati per pagina
public/images/  Immagini e loghi
tests/          Test browser di contenuti, SEO, menu e carosello
.github/        Controlli automatici di integrazione continua
docs/           Documentazione dell'architettura
```

Per modificare un marchio o un catalogo, aggiornare il file corrispondente in `src/data`. Le pagine armadi, cucine e piani usano il componente `BrandPage` e gli stessi componenti per presentare marchi e cataloghi, mantenendo i rispettivi stili. I dati aziendali e le voci di navigazione sono in `src/data/site.js`.

Navbar e Footer sono inseriti una volta sola in `src/app/layout.js`. Le pagine contengono il proprio elemento `main`: non aggiungere nuovamente header o footer. Le animazioni di ingresso sono CSS e rispettano `prefers-reduced-motion`.

## Dominio e SEO

Il dominio attuale è https://arredamentisormani.francesco-sorma03.workers.dev. Questo è anche il valore predefinito se la variabile di ambiente non è impostata.

Copiare `.env.example` in `.env.local` e impostare `NEXT_PUBLIC_SITE_URL` quando il dominio cambia. Usare un'origine HTTP(S), senza percorsi, query o frammenti. La variabile deve essere disponibile **durante la build**, anche su Cloudflare. Dopo una modifica del dominio ricostruire e distribuire il sito.

Ogni pagina ha titolo, descrizione, URL canonico e metadati Open Graph/Twitter. `/sitemap.xml` e `/robots.txt` usano lo stesso dominio. Per aggiungere una pagina, registrare il percorso e i metadati in `src/data/pages.js` ed esportare `pageMetadata('/percorso')` dalla pagina. La sitemap include automaticamente le pagine registrate.

## Verifiche

Installare Chromium per Playwright una volta:

```sh
npx playwright install chromium
```

Eseguire tutti i controlli:

```sh
npm run check
```

Il comando esegue lint, build di produzione e test browser. `npm test` richiede una build già completata e avvia automaticamente un server sulla porta 3100, che deve essere libera. I test verificano tutte le pagine senza JavaScript su mobile, i metadati, sitemap/robots, apertura e chiusura del menu, navigazione e ciclo dei caroselli anche con movimento ridotto. Le tracce degli eventuali errori sono in `test-results`.

GitHub Actions esegue gli stessi controlli a ogni push e pull request. Il workflow verifica il progetto e non effettua pubblicazioni.

**Pubblicazione:** Cloudflare è collegato al repository e pubblica automaticamente il sito a ogni push, indipendentemente dall'esito di GitHub Actions. Eseguire `npm run check` prima di fare push. I dettagli sono in [docs/ARCHITETTURA.md](docs/ARCHITETTURA.md#build-e-distribuzione).

## Build e Cloudflare

```sh
npm run build
npm run start
```

Per la preview con l'adattatore OpenNext:

```sh
npm run preview
```

La build OpenNext su Windows può richiedere WSL; per riprodurre l'ambiente di distribuzione è preferibile Linux/WSL. Per pubblicare manualmente sul Worker configurato in `wrangler.jsonc` (di norma non serve, perché la pubblicazione avviene a ogni push), dopo aver configurato l'accesso Cloudflare:

```sh
npm run deploy
```

Le immagini locali sono prevalentemente WebP. L'ottimizzazione automatica di Next rimane disattivata nella configurazione attuale; il binding Cloudflare `IMAGES` è presente ma non viene utilizzato da Next finché `images.unoptimized` è `true`.

Il sito usa font di sistema e non scarica font Google durante la build.
