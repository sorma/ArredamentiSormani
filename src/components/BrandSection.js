import Image from 'next/image';
import Link from 'next/link';
import CatalogSection from './CatalogSection';

export default function BrandSection({ brand, styles, priority = false }) {
  return (
    <section className={styles.brandSection}>
      <div className={styles.brandIntro}>
        <div className={styles.brandLogoWrap}>
          <Image src={brand.logo} alt={brand.alt} width={170} height={170} className={styles.brandLogo} priority={priority} />
        </div>
        <div className={styles.brandContent}>
          <span className={styles.brandEyebrow}>In collaborazione</span>
          <h2 className={styles.brandTitle}>{brand.titolo || brand.nome}</h2>
          <p className={styles.brandText}>{brand.testo1}</p>
          <p className={styles.brandText}>{brand.testo2}</p>
          <div className={styles.featureList}>
            {brand.punti.map((item) => (
              <div key={item} className={styles.featureItem}>
                <span className={styles.featureDot} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className={styles.brandActions}>
            <Link href="/contatti" className={styles.primaryLink}>Richiedi una consulenza</Link>
            <a href={brand.linkBrand} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink}>Scopri il brand</a>
          </div>
        </div>
      </div>
      <div className={styles.brandStats}>
        {brand.stats.map((item) => (
          <div key={item.label} className={styles.statCard}>
            <span className={styles.statValue}>{item.valore}</span>
            <span className={styles.statLabel}>{item.label}</span>
          </div>
        ))}
      </div>
      <div className={styles.brandNote}><p>{brand.nota}</p></div>
      <CatalogSection items={brand.cataloghi} brand={brand.nome} styles={styles} />
    </section>
  );
}
