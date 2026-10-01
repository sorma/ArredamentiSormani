'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { contacts, navigation } from '@/data/site';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  // Reset the menu whenever navigation changes, including browser history.
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.leftArea}>
            <Link href="/" className={styles.logo} onClick={closeMenu}>
              <Image src="/images/logo.png" alt="Logo Arredamenti Sormani" width={260} height={78} className={styles.logoImage} priority />
            </Link>
          </div>
          <nav className={styles.desktopNav} aria-label="Navigazione principale">
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} className={styles.navlink} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
            ))}
          </nav>
          <div className={styles.rightArea}>
            <a href={contacts.tel} className={styles.callButton} aria-label={`Chiama ${contacts.phone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>Chiama ora</span>
            </a>
            <button ref={toggleRef} type="button" className={styles.toggle} onClick={() => setIsOpen((prev) => !prev)} aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'} aria-expanded={isOpen} aria-controls="mobile-navigation">
              {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <nav id="mobile-navigation" aria-label="Navigazione mobile" className={`${styles.mobilePanel} ${isOpen ? styles.mobilePanelOpen : ''}`} inert={!isOpen}>
        <a href={contacts.tel} className={styles.mobileCallButton} aria-label={`Chiama ${contacts.phone}`}>
          <Phone size={18} aria-hidden="true" />
          <span>Chiama ora</span>
        </a>
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} className={styles.mobileLink} onClick={closeMenu} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      {isOpen && <button type="button" className={styles.backdrop} onClick={closeMenu} aria-label="Chiudi menu" tabIndex={-1} />}
    </>
  );
}
