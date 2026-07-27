import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ProductDetails from '@/components/ProductDetails/ProductDetails';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;

  // Find product by exact slug field first, then fall back to name-based slug
  const product = products.find(p => {
    if (p.slug === slug) return true;
    const nameSlug = p.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    return nameSlug === slug;
  });

  if (!product) notFound();

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <ProductDetails product={product} />
      </div>
      <Footer />
    </main>
  );
}
