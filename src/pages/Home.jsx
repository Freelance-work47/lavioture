import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/lib/i18n';
import Navbar from '@/components/site/Navbar';
import Hero from '@/components/site/Hero';
import Marquee from '@/components/site/Marquee';
import About from '@/components/site/About';
import Services from '@/components/site/Services';
import Results from '@/components/site/Results';
import Testimonials from '@/components/site/Testimonials';
import Contact from '@/components/site/Contact';
import Footer from '@/components/site/Footer';
import WhatsAppFloat from '@/components/site/WhatsAppFloat';
import Seo from '@/components/site/Seo';

export default function Home() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Seo />
        <div className="min-h-screen overflow-x-hidden bg-paper">
          <Navbar />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Services />
            <Results />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}