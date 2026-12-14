import { useState, useEffect, useRef } from 'react';
import { useShop } from '../../context/ShopContext';
import { Search, X, ArrowRight, Star } from 'lucide-react';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, PRODUCTS, navigateTo } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim() === '' 
    ? PRODUCTS.slice(0, 4) 
    : PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.style.toLowerCase().includes(query.toLowerCase()) ||
        p.strapType.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelect = (productId) => {
    setIsSearchOpen(false);
    setQuery('');
    navigateTo('product-detail', productId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden z-10 animate-fade-in-up border border-[#D4AF37]/30">
        <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center gap-3 bg-[#FAF9F6]">
          <Search className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Crown & Co. timepieces (e.g. Executive, Classic, Automatic, Rose Gold)..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1 bg-slate-200 rounded-full"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="font-serif-luxury text-xs uppercase tracking-widest font-bold text-slate-500">
              {query ? `Search Results (${filteredProducts.length})` : 'Popular Timepieces'}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif-luxury text-base font-semibold text-slate-800">No timepieces match "{query}"</p>
              <p className="text-xs text-slate-500 font-light mt-1">Try searching for "Chronograph", "Gold", "Classic", or "Women".</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelect(product.id)}
                  className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#FAF9F6] border border-transparent hover:border-slate-200 transition-all cursor-pointer group"
                >
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl bg-slate-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-0.5">
                      <span className="uppercase tracking-wider text-[#B8860B] font-medium">{product.category}'s Watch</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                    <h4 className="font-serif-luxury text-sm font-bold text-slate-900 group-hover:text-[#B8860B] transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-light truncate">{product.tagline}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="font-serif-luxury text-sm font-extrabold text-slate-900 block">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-[#B8860B] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5 mt-1">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
