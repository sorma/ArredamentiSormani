import { pageMetadata } from '@/lib/metadata';
import BrandSection from '@/components/BrandSection';
import { brandSections } from '@/data/piani';
import styles from './piani.module.css';

export const metadata = pageMetadata('/piani');

export default function PianiPage() {
  return (
    <>

      <main className={styles.pageWrapper}>
        <div
          className={`${styles.container} page-enter`}
        >
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Piani da lavoro
              <br />
              per ogni progetto cucina
            </h1>
            <p className={styles.subtitle}>
              Superfici selezionate per completare ogni composizione con
              materiali di qualità, finiture ricercate e soluzioni pensate per
              durare nel tempo senza rinunciare all&apos;estetica.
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
