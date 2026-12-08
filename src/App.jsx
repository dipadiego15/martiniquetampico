import { useEffect } from 'react';
import { MARQUEE_TOP, MARQUEE_VISIT } from '@/data/catalog';
import { destroySmoothScroll, initSmoothScroll } from '@/lib/smoothScroll';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Marquee from '@/components/ui/Marquee';
import Preloader from '@/components/ui/Preloader';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';
import Hero from '@/sections/Hero';
import Manifesto from '@/sections/Manifesto';
import Lookbook from '@/sections/Lookbook';
import Collections from '@/sections/Collections';
import LookBuilder from '@/sections/LookBuilder';
import Holiday from '@/sections/Holiday';
import Gallery from '@/sections/Gallery';
import Reviews from '@/sections/Reviews';
import Visit from '@/sections/Visit';

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    return destroySmoothScroll;
  }, []);

  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Marquee items={MARQUEE_TOP} />
        <Manifesto />
        <Lookbook />
        <Collections />
        <LookBuilder />
        <Holiday />
        <Gallery />
        <Reviews />
        <Marquee items={MARQUEE_VISIT} variant="plain" size="lg" speed={50} />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
