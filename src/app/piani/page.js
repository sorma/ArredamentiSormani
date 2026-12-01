import { pageMetadata } from '@/lib/metadata';
import BrandPage from '@/components/BrandPage';
import { brandSections } from '@/data/piani';
import styles from './piani.module.css';

export const metadata = pageMetadata('/piani');

export default function PianiPage() {
  return (
    <BrandPage
      styles={styles}
      brands={brandSections}
      title={<>Piani da lavoro<br />per ogni progetto cucina</>}
      subtitle="Superfici selezionate per completare ogni composizione con materiali di qualità, finiture ricercate e soluzioni pensate per durare nel tempo senza rinunciare all'estetica."
    />
  );
}
