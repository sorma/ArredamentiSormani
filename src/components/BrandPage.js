import BrandSection from './BrandSection';
import BrandDisclaimer from './BrandDisclaimer';

/**
 * Struttura comune delle pagine di categoria (armadi, cucine, piani):
 * hero, una BrandSection per marchio e avvertenza sui marchi.
 * L'aspetto dipende dal CSS Module passato in `styles`.
 */
export default function BrandPage({ title, subtitle, brands, styles }) {
  return (
    <main className={styles.pageWrapper}>
      <div className={`${styles.container} page-enter`}>
        <section className={styles.hero}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </section>

        {brands.map((brand, index) => (
          <BrandSection key={brand.nome} brand={brand} styles={styles} priority={index === 0} />
        ))}

        <BrandDisclaimer className={styles.disclaimer} />
      </div>
    </main>
  );
}
