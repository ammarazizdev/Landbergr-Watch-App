import { useShop } from '../context/ShopContext';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import Breadcrumbs from '../components/common/Breadcrumbs';

export default function Shop() {
  const { PRODUCTS, filters } = useShop();

  const filteredProducts = PRODUCTS.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (filters.tag === 'new' && !product.isNew && product.badge !== 'New') return false;
    if (filters.tag === 'bestseller' && !product.isBestSeller && product.badge !== 'Best Seller') return false;
    if (filters.tag === 'sale' && !product.isSale && product.badge !== 'Sale') return false;

    if (filters.style !== 'all' && product.style !== filters.style) return false;
    if (filters.strap !== 'all' && product.strapType !== filters.strap) return false;
    if (product.price > filters.maxPrice) return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filters.sort === 'price-low-high') {
      return a.price - b.price;
    }
    if (filters.sort === 'price-high-low') {
      return b.price - a.price;
    }
    if (filters.sort === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  const title = filters.category === 'men' 
    ? "Men's Luxury Watches" 
    : filters.category === 'women' 
    ? "Women's Luxury Watches" 
    : "The Crown Collection";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-6">
      <Breadcrumbs items={[{ label: title }]} />

      <div className="bg-[#121212] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden text-center space-y-3 border border-[#D4AF37]/30 shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37]">
          GENEVA ATELIER SELECTION
        </span>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white">
          {title}
        </h1>
        <p className="font-serif-luxury text-sm sm:text-base text-slate-300 italic max-w-xl mx-auto font-light">
          "Discover our collection of timeless watches."
        </p>
      </div>

      <ProductFilter totalCount={sortedProducts.length} />
      <ProductGrid products={sortedProducts} />
    </div>
  );
}
