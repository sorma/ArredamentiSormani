import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, MessageSquare } from 'lucide-react';

export default function CatalogSection({ items, brand, styles }) {
  return (
    <div className={styles.catalogSection}>
      <h3 className={styles.catalogHeading}>Collezioni e contatti</h3>
      <div className={styles.catalogGrid}>
        {items.map((item) => {
          const external = item.esterno;
          const Icon = external ? BookOpen : MessageSquare;
          const Arrow = external ? ArrowUpRight : ArrowRight;
          const content = (
            <>
              <div className={`${styles.catalogIcon} ${external ? '' : styles.catalogIconAccent}`}>
                <Icon size={32} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div className={styles.catalogBody}>
                <span className={styles.catalogBrand}>{brand}</span>
                <h4 className={styles.catalogTitle}>{item.titolo}</h4>
                <p className={styles.catalogDesc}>{item.descrizione}</p>
              </div>
              <div className={styles.catalogFooter}>
                <span className={`${styles.catalogCta} ${external ? '' : styles.catalogCtaAccent}`}>
                  {external ? 'Scopri' : 'Contattaci'}
                  <Arrow size={14} aria-hidden="true" />
                </span>
              </div>
            </>
          );
          return external ? (
            <a key={item.titolo} href={item.link} target="_blank" rel="noopener noreferrer" className={styles.catalogCard}>
              {content}
            </a>
          ) : (
            <Link key={item.titolo} href={item.link} className={`${styles.catalogCard} ${styles.catalogCardAccent}`}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
