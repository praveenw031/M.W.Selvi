import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ProductGrid from '@/components/ProductGrid/ProductGrid';
import { products } from '@/data/products';

export default async function ProductsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const mainCategoryFilter = resolvedSearchParams?.mainCategory;
  const subCategoryFilter = resolvedSearchParams?.subCategory;
  const categoryFilter = resolvedSearchParams?.category; // legacy support

  let filteredProducts = products;

  if (mainCategoryFilter) {
    filteredProducts = filteredProducts.filter(
      p => p.mainCategory?.toLowerCase() === mainCategoryFilter.toLowerCase()
    );
  }

  if (subCategoryFilter) {
    filteredProducts = filteredProducts.filter(
      p => p.subCategory?.toLowerCase() === subCategoryFilter.toLowerCase()
    );
  }

  // Legacy category filter support
  if (categoryFilter && !mainCategoryFilter && !subCategoryFilter) {
    filteredProducts = filteredProducts.filter(
      p => p.mainCategory?.toLowerCase() === categoryFilter.toLowerCase() ||
           p.subCategory?.toLowerCase() === categoryFilter.toLowerCase()
    );
  }

  const title = subCategoryFilter
    ? subCategoryFilter
    : mainCategoryFilter
    ? `${mainCategoryFilter} Products`
    : 'Our Signature Products';

  const subtitle = subCategoryFilter
    ? mainCategoryFilter || 'Category'
    : filteredProducts.length > 0
    ? 'Catalogue'
    : 'Catalogue';

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <section className="container mobile-product" style={{ flex: 1, padding: '10rem 15px 4rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.9rem', color: '#718096', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {subtitle}
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem', color: '#1A202C' }}>
            {title}
          </h1>
          {filteredProducts.length > 0 && (
            <p style={{ color: '#718096', marginTop: '0.5rem' }}>
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          )}
        </div>
        <ProductGrid items={filteredProducts} />
      </section>
      <Footer />
    </main>
  );
}
