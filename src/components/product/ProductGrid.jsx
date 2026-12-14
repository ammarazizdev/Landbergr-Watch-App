import ProductCard from './ProductCard';
import { SlidersHorizontal, RefreshCw } from 'lucide-react';

export default function ProductGrid({ products, isLoading = false, onResetFilters }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="w-full aspect-square skeleton-shimmer rounded-xl" />
            <div className="h-3 w-1/3 skeleton-shimmer rounded" />
            <div className="h-5 w-3/4 skeleton-shimmer rounded" />
            <div className="h-4 w-1/2 skeleton-shimmer rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="py-20 px-4 text-center bg-white rounded-3xl border border-dashed border-slate-300 max-w-lg mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-amber-50 text-[#D4AF37] flex items-center justify-center mx-auto mb-4">
          <SlidersHorizontal className="w-8 h-8" />
        </div>
        <h3 className="font-serif-luxury text-xl font-bold text-slate-900 mb-2">No Matching Watches Found</h3>
        <p className="text-sm text-slate-500 font-light mb-6">
          We couldn't find any watches matching your selected criteria. Try adjusting your filter settings or search term.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 bg-[#121212] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-md"
          >
            <RefreshCw className="w-4 h-4" />
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
