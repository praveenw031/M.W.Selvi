import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import CategoryStrip from '@/components/CategoryStrip/CategoryStrip';
import ProductSection from '@/components/ProductSection/ProductSection';
import WhatsAppCommunity from '@/components/WhatsAppCommunity/WhatsAppCommunity';
import Features from '@/components/Features/Features';
import Testimonials from '@/components/Testimonials/Testimonials';
import FAQ from '@/components/FAQ/FAQ';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CategoryStrip />
      <ProductSection />
      <WhatsAppCommunity />
      <Features />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
