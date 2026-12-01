import { pageMetadata } from '@/lib/metadata';
import BrandPage from '@/components/BrandPage';
import { brandSections } from '@/data/cucine';
import styles from './cucine.module.css';

export const metadata = pageMetadata('/cucine');

export default function CucinePage() {
  return (
    <BrandPage
      styles={styles}
      brands={brandSections}
      title={<>Cucine progettate<br />per essere vissute</>}
      subtitle="Una selezione di soluzioni pensate per unire estetica, funzionalità e qualità, con progetti capaci di adattarsi davvero ai tuoi spazi."
    />
  );
}
