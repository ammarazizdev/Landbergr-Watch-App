import { useShop } from '../../context/ShopContext';
import ProductCard from './ProductCard';

export default function RelatedProducts({ currentProductId, category }) {
  const { PRODUCTS } = useShop();

  const related = PRODUCTS.filter(
    (p) => p.id !== currentProductId && (p.category === category || category === 'all')
  ).slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="pt-16 border-t border-slate-200">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
          Curated Horology
        </span>
        <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-slate-900">
          You May Also Like
        </h3>
        <p className="text-xs text-slate-500 font-light mt-2">
          Discover complementary timepieces crafted with identical perfection and Swiss heritage.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
