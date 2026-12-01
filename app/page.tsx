import Footer from '@/components/Footer';
import { FilmSound } from '@/components/FilmSound';
import Navbar from '@/components/Navbar';
import { collections, email, showroom, workshop } from '@/components/content';
import About from '@/components/sections/About';
import Collections from '@/components/sections/Collections';
import Contact from '@/components/sections/Contact';
import Craftsmanship from '@/components/sections/Craftsmanship';
import Gallery from '@/components/sections/Gallery';
import Hero from '@/components/sections/Hero';
import MaterialLab from '@/components/sections/MaterialLab';

export default function Home() {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Mohan Glass Decor',
    description: 'Decorative glass, designer mirrors, etching, UV printing, glass cutting and fitting in Wardha, Maharashtra.',
    url: process.env.SITE_URL,
    email,
    telephone: '+91-94221-41442',
    address: [showroom, workshop].map((streetAddress) => ({ '@type': 'PostalAddress', streetAddress: streetAddress.split(', Wardha')[0], addressLocality: 'Wardha', addressRegion: 'Maharashtra', addressCountry: 'IN' })),
    areaServed: 'Wardha, Maharashtra',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Glass Products and Services', itemListElement: collections.flatMap((collection) => collection.services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))) },
  };

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <FilmSound>
      <Navbar />
      <main id="main">
        <Hero /><Gallery /><Collections /><MaterialLab /><Craftsmanship /><About /><Contact />
      </main>
    </FilmSound>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
  </>;
}
