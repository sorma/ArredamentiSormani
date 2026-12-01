import { pageMetadata } from '@/lib/metadata';
import BrandPage from '@/components/BrandPage';
import { brandSections } from '@/data/armadi';
import styles from './armadi.module.css';

export const metadata = pageMetadata('/armadi');

export default function ArmadiPage() {
  return (
    <BrandPage
      styles={styles}
      brands={brandSections}
      title={<>Armadi progettati<br />per valorizzare ogni spazio</>}
      subtitle="Soluzioni pensate per unire ordine, eleganza e funzionalità, con progetti capaci di adattarsi con precisione agli ambienti della casa."
    />
  );
}
