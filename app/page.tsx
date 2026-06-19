import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import StickyBuyBar from '@/components/StickyBuyBar';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Gallery from '@/components/sections/Gallery';
import HowItWorks from '@/components/sections/HowItWorks';
import Modes from '@/components/sections/Modes';
import Anatomy from '@/components/sections/Anatomy';
import Specs from '@/components/sections/Specs';
import Preorder from '@/components/sections/Preorder';
import Faq from '@/components/sections/Faq';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Gallery />
        <HowItWorks />
        <Modes />
        <Anatomy />
        <Specs />
        <Preorder />
        <Faq />
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
