import { pageMetadata } from '@/lib/metadata';
import BrandSection from '@/components/BrandSection';
import { brandSections } from '@/data/armadi';
import styles from './armadi.module.css';

export const metadata = pageMetadata('/armadi');

export default function ArmadiPage() {
  return (
    <>

      <main className={styles.pageWrapper}>
        <div
          className={`${styles.container} page-enter`}
        >
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Armadi progettati
              <br />
              per valorizzare ogni spazio
            </h1>
            <p className={styles.subtitle}>
              Soluzioni pensate per unire ordine, eleganza e funzionalità, con
              progetti capaci di adattarsi con precisione agli ambienti della casa.
            </p>
          </section>

          {brandSections.map((brand, index) => (
            <BrandSection key={brand.nome} brand={brand} styles={styles} priority={index === 0} />
          ))}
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
