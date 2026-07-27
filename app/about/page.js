import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section style={{ padding: '2rem 1.5rem' }}>
        <h1>About</h1>
        <p>About page for the product showcase website.</p>
      </section>
      <Footer />
    </main>
  );
}
