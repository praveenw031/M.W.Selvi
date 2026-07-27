import ProductCard from '@/components/ProductSection/ProductCard';
import '@/components/ProductSection/ProductSection.css';

export default function ProductGrid({ items }) {
  return (
    <div className="product-section" style={{ background: 'transparent', padding: 0 }}>
      <div className="product-section__shell" style={{ padding: 0 }}>
        <div className="product-section__grid" style={{ padding: 0 }}>
          {items?.map((item, index) => (
            <div key={item.id}>
              <ProductCard product={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
