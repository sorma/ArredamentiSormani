import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/data/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website', locale: 'it_IT', siteName: site.name,
    images: [{ url: '/images/cucina1.webp', alt: 'Cucina Arredamenti Sormani' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
