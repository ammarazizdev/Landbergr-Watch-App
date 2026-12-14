import { useShop } from '../context/ShopContext';
import ProductCard from '../components/product/ProductCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { Heart, Compass } from 'lucide-react';

export default function WishlistPage() {
  const { PRODUCTS, wishlist, navigateTo } = useShop();

  const favoriteProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-8 text-left">
      <Breadcrumbs items={[{ label: 'Favorites' }]} />

      <div className="bg-[#121212] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden text-center space-y-3 border border-[#D4AF37]/30 shadow-xl">
        <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center mx-auto">
          <Heart className="w-6 h-6 fill-[#D4AF37]" />
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-extrabold text-white">
          Your Favorites
        </h1>
        <p className="font-serif-luxury text-sm text-slate-300 italic font-light">
          "A curated selection of timepieces tailored to your personal aesthetic."
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="py-20 px-4 text-center bg-white rounded-3xl border border-slate-200 max-w-xl mx-auto my-8 shadow-sm space-y-5">
          <div className="w-20 h-20 rounded-full bg-slate-50 text-[#D4AF37] flex items-center justify-center mx-auto border border-slate-200">
            <Compass className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h2 className="font-serif-luxury text-2xl font-bold text-slate-900">
              Your collection is waiting.
            </h2>
            <p className="text-xs text-slate-500 font-light max-w-md mx-auto">
              "Save the watches that catch your eye by tapping the heart icon on any model."
            </p>
          </div>

          <div>
            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center gap-2 bg-[#121212] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all shadow-md"
            >
              Explore Watches
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-500 font-light border-b border-slate-200 pb-3">
            <span>Saved items ({favoriteProducts.length})</span>
            <button 
              onClick={() => navigateTo('shop')}
              className="text-[#B8860B] font-semibold hover:underline"
            >
              + Add More Timepieces
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
