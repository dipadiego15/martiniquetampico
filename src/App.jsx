import { MARQUEE_ITEMS } from '@/data/catalog';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Marquee from '@/components/ui/Marquee';
import Preloader from '@/components/ui/Preloader';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';
import Hero from '@/sections/Hero';
import TrendingTones from '@/sections/TrendingTones';
import Collections from '@/sections/Collections';
import LookBuilder from '@/sections/LookBuilder';
import ColorStory from '@/sections/ColorStory';
import Holiday from '@/sections/Holiday';
import Bags from '@/sections/Bags';
import About from '@/sections/About';
import Visit from '@/sections/Visit';

export default function App() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Marquee items={MARQUEE_ITEMS} />
        <TrendingTones />
        <Collections />
        <LookBuilder />
        <ColorStory />
        <Holiday />
        <Bags />
        <About />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
