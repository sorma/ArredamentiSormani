import Link from 'next/link';
import { contacts, navigation, informationLinks, site } from '@/data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topGrid}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.brand}>{site.name}</Link>
            <p className={styles.brandText}>
              Soluzioni d&apos;arredo pensate per unire estetica, funzionalità e cura
              del dettaglio in ogni ambiente della casa.
            </p>
          </div>
          <div className={styles.linksColumn}>
            <span className={styles.columnTitle}>Navigazione</span>
            <nav className={styles.linkList} aria-label="Navigazione nel footer">
              {navigation.map(({ href, label }) => (
                <Link key={href} href={href} className={styles.footerLink}>{label}</Link>
              ))}
            </nav>
          </div>
          <div className={styles.linksColumn}>
            <span className={styles.columnTitle}>Informazioni</span>
            <div className={styles.linkList}>
              {informationLinks.map(({ href, label }) => (
                <Link key={href} href={href} className={styles.footerLink}>{label}</Link>
              ))}
            </div>
          </div>
          <div className={styles.contactColumn}>
            <span className={styles.columnTitle}>Contatti</span>
            <a href={contacts.tel} className={styles.contactLink}>{contacts.phone}</a>
            <a href={contacts.mapsUrl} className={styles.contactLink} target="_blank" rel="noopener noreferrer">{contacts.address}</a>
          </div>
        </div>
        <div className={styles.bottomBar}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {site.name} — P.IVA {contacts.vat}.
            Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
