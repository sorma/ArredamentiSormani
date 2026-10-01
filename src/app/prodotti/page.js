import { pageMetadata } from '@/lib/metadata';
import { categorie } from '@/data/prodotti';
import Image from 'next/image';
import Link from 'next/link';
import styles from './prodotti.module.css';

export const metadata = pageMetadata('/prodotti');

export default function ProdottiPage() {
  return (
    <>

      <main className={styles.pageWrapper}>
        <div
          className={`${styles.container} page-enter`}
        >
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Prodotti e marchi
              <br />
              per arredare con qualità
            </h1>
            <p className={styles.subtitle}>
              Oltre 40 anni di esperienza nel settore del mobile ci hanno
              permesso di costruire collaborazioni solide con aziende selezionate.
              Una proposta coerente per cucine, armadi e piani da lavoro, adatta
              a diversi stili abitativi.
            </p>
          </section>

          <section className={styles.grid}>
            {categorie.map((categoria) => (
              <article className={styles.card} key={categoria.nome}>
                <div className={styles.cardTop}>
                  <span className={styles.sectionLabel}>Categoria</span>
                  <h2 className={styles.cardTitle}>{categoria.nome}</h2>
                </div>

                <div className={styles.logoBlock}>
                  <span className={styles.brandLabel}>
                    Le nostre collaborazioni
                  </span>

                  <div className={styles.logoGrid}>
                    {categoria.brands.map((brand) => (
                      <div className={styles.logoItem} key={brand.nome}>
                        <div className={styles.logoVisual}>
                          <Image
                            src={brand.logo}
                            alt={brand.nome}
                            fill
                            className={styles.brandLogo}
                            sizes="220px"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className={styles.cardDesc}>{categoria.descrizione}</p>

                <Link href={categoria.href} className={styles.cardButton}>
                  {categoria.cta}
                </Link>
              </article>
            ))}
          </section>

          <p className={styles.disclaimer}>
            I marchi citati sono di proprietà dei rispettivi titolari.
            Operiamo come azienda indipendente e non siamo store ufficiali
            dei produttori elencati.
          </p>
        </div>
      </main>
    </>
  );
}
