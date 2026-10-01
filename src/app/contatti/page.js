import { contacts } from '@/data/site';
import { MapPin, Mail, Phone, ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import styles from './contatti.module.css';

export const metadata = pageMetadata('/contatti');

export default function ContattiPage() {
  return (
    <div className={styles.pageWrapper}>

      <main
        className={`${styles.container} page-enter`}
      >
        <section className={styles.hero}>
          <h1 className={styles.title}>Parliamo del tuo progetto</h1>
          <p className={styles.subtitle}>
            Siamo a disposizione per informazioni, appuntamenti in showroom e
            richieste sui nostri arredamenti. Qui trovi tutti i riferimenti utili
            per contattarci in modo diretto e semplice.
          </p>
        </section>

        <section className={styles.content}>
          <div className={styles.leftColumn}>
            <div className={styles.introCard}>
              <h2>Un contatto diretto, semplice e immediato</h2>
              <p>
                Preferiamo un rapporto chiaro e personale, capace di accompagnarti
                nella scelta di soluzioni su misura per i tuoi ambienti.
              </p>
            </div>

            <div className={styles.contactGrid}>
              <article className={styles.contactCard}>
                <div className={styles.iconWrap}>
                  <MapPin aria-hidden="true" />
                </div>
                <div>
                  <span className={styles.cardLabel}>Indirizzo</span>
                  <h3>Showroom</h3>
                  <p>{contacts.address}</p>
                </div>
              </article>

              <article className={styles.contactCard}>
                <div className={styles.iconWrap}>
                  <Mail aria-hidden="true" />
                </div>
                <div>
                  <span className={styles.cardLabel}>Email</span>
                  <h3>Scrivici</h3>
                  <p>{contacts.email}</p>
                </div>
              </article>

              <article className={styles.contactCard}>
                <div className={styles.iconWrap}>
                  <Phone aria-hidden="true" />
                </div>
                <div>
                  <span className={styles.cardLabel}>Telefono</span>
                  <h3>Chiamaci</h3>
                  <p>{contacts.phone}</p>
                </div>
              </article>
            </div>
          </div>

          <aside className={styles.infoSection}>
            <div className={styles.infoCard}>
              <span className={styles.infoEyebrow}>Arredamenti Sormani</span>

              <h2>Soluzioni d’arredo su misura</h2>

              <p className={styles.infoText}>
                Cura del dettaglio, attenzione al cliente e consulenza diretta
                per trasformare ogni ambiente in uno spazio armonioso,
                funzionale e personale.
              </p>

              <div className={styles.infoNote}>
                <p>
                  Ti accogliamo in showroom per un confronto diretto, con
                  attenzione ai dettagli e soluzioni pensate davvero sui tuoi
                  spazi.
                </p>
              </div>

              <div className={styles.infoFeatures}>
                <div className={styles.infoFeature}>
                  <span className={styles.featureDot}></span>
                  <span>Consulenza personale</span>
                </div>

                <div className={styles.infoFeature}>
                  <span className={styles.featureDot}></span>
                  <span>Progetti su misura</span>
                </div>

                <div className={styles.infoFeature}>
                  <span className={styles.featureDot}></span>
                  <span>Attenzione ai dettagli</span>
                </div>
              </div>

              <div className={styles.infoActions}>
                <a href={contacts.tel} className={styles.primaryLink}>
                  <span>Chiama ora</span>
                  <span className={styles.arrow}>
                    <ArrowRight aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={contacts.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryLink}
                >
                  <span>Apri Maps</span>
                  <span className={styles.arrow}>
                    <ArrowRight aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
