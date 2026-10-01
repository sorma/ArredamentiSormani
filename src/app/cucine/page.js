import { pageMetadata } from '@/lib/metadata';
import BrandSection from '@/components/BrandSection';
import { brand } from '@/data/cucine';
import styles from './cucine.module.css';

export const metadata = pageMetadata('/cucine');

export default function CucinePage() {
  return (
    <>

      <main className={styles.pageWrapper}>
        <div
          className={`${styles.container} page-enter`}
        >
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Cucine progettate
              <br />
              per essere vissute
            </h1>
            <p className={styles.subtitle}>
              Una selezione di soluzioni pensate per unire estetica,
              funzionalità e qualità, con progetti capaci di adattarsi davvero
              ai tuoi spazi.
            </p>
          </section>

          <BrandSection brand={brand} styles={styles} priority />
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
