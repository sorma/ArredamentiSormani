import { pageMetadata } from '@/lib/metadata';
import Carousel from '@/components/Carousel';
import { armadi, cucine } from '@/data/lavori';
import Link from 'next/link';
import styles from './lavori.module.css';

export const metadata = pageMetadata('/lavori');

export default function LavoriPage() {
  return (
    <>

      <main className={styles.pageWrapper}>
        <div
          className={`${styles.container} page-enter`}
        >
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Realizzazioni pensate
              <br />
              con stile e carattere
            </h1>
            <p className={styles.subtitle}>
              Una selezione di ambienti progettati per unire estetica,
              funzionalità e attenzione ai dettagli, con soluzioni capaci di
              valorizzare davvero ogni spazio.
            </p>
          </section>

          <section className={styles.introRow}>
            <div className={styles.introCard}>
              <span className={styles.introEyebrow}>I nostri lavori</span>
              <h2 className={styles.introTitle}>Ogni progetto è unico</h2>
              <p className={styles.introText}>
                Queste realizzazioni mostrano come cucine, armadi e ambienti
                completi vengono trasformati attraverso una progettazione attenta
                agli spazi, ai materiali e alle esigenze di chi li abita.
              </p>
            </div>

            <div className={styles.introStats}>
              <div className={styles.statCard}>
                <span className={styles.statValue}>Su misura</span>
                <span className={styles.statLabel}>
                  Ogni progetto adattato allo spazio reale
                </span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>Dettaglio</span>
                <span className={styles.statLabel}>
                  Cura nella scelta di materiali e finiture
                </span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>Consulenza</span>
                <span className={styles.statLabel}>
                  Accompagnamento dal progetto alla posa
                </span>
              </div>
            </div>
          </section>

          <section className={styles.carouselsRow}>
            <Carousel
              items={armadi}
              eyebrow="Ambienti su misura"
              label="Armadi, cabine e soggiorni"
            />
            <Carousel
              items={cucine}
              eyebrow="Il cuore della casa"
              label="Cucine e zone pranzo"
            />
          </section>

          <section className={styles.ctaSection}>
            <div className={styles.ctaBox}>
              <div>
                <h2 className={styles.ctaTitle}>Vuoi un progetto simile?</h2>
                <p className={styles.ctaText}>
                  Passa in showroom o contattaci per parlare del tuo spazio.
                  Progettiamo insieme una soluzione su misura per te.
                </p>
              </div>
              <Link href="/contatti" className={styles.ctaLink}>
                Richiedi una consulenza
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
