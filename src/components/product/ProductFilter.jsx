import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { FILTER_TAGS, WATCH_STYLES, STRAP_TYPES, CATEGORIES } from '../../data/products';
import { SlidersHorizontal, X, RotateCcw, ArrowUpDown } from 'lucide-react';

export default function ProductFilter({ totalCount }) {
  const { filters, setFilters } = useShop();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const resetFilters = () => {
    setFilters({
      category: 'all',
      tag: 'all',
      style: 'all',
      strap: 'all',
      maxPrice: 15000,
      searchQuery: '',
      sort: 'featured'
    });
  };

  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${
                filters.category === cat.id
                  ? 'bg-[#121212] text-[#D4AF37] shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <span>Filter</span>
            {(filters.style !== 'all' || filters.strap !== 'all' || filters.tag !== 'all' || filters.maxPrice < 15000) && (
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            )}
          </button>

          <span className="text-xs text-slate-500 font-light hidden sm:inline">
            Showing <strong className="text-slate-900 font-semibold">{totalCount}</strong> watches
          </span>

          <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filters.sort}
              onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
              className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <span className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold mr-1">Filter Tag:</span>
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag.id}
            onClick={() => setFilters(prev => ({ ...prev, tag: tag.id }))}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              filters.tag === tag.id
                ? 'bg-[#D4AF37] text-black font-semibold shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {tag.label}
          </button>
        ))}

        {(filters.style !== 'all' || filters.strap !== 'all' || filters.tag !== 'all' || filters.category !== 'all' || filters.maxPrice < 15000) && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-[11px] text-rose-600 hover:text-rose-700 font-medium ml-auto pl-2"
          >
            <RotateCcw className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>

      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white text-slate-900 shadow-2xl flex flex-col justify-between z-10 animate-fade-in-up">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif-luxury text-lg font-bold">Filter Collection</h3>
              </div>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto flex-1 text-left">
              <div>
                <label className="font-serif-luxury text-xs uppercase tracking-widest font-bold text-slate-900 block mb-3">
                  Gender / Category
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setFilters(prev => ({ ...prev, category: c.id }))}
                      className={`py-2 rounded-xl text-xs font-semibold ${
                        filters.category === c.id 
                          ? 'bg-[#121212] text-[#D4AF37]' 
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {c.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-serif-luxury text-xs uppercase tracking-widest font-bold text-slate-900 block mb-3">
                  Watch Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {WATCH_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setFilters(prev => ({ ...prev, style: style.id }))}
                      className={`px-3 py-2 rounded-xl text-xs font-medium ${
                        filters.style === style.id
                          ? 'bg-[#D4AF37] text-black font-semibold'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-serif-luxury text-xs uppercase tracking-widest font-bold text-slate-900 block mb-3">
                  Strap Material
                </label>
                <div className="flex flex-wrap gap-2">
                  {STRAP_TYPES.map((strap) => (
                    <button
                      key={strap.id}
                      onClick={() => setFilters(prev => ({ ...prev, strap: strap.id }))}
                      className={`px-3 py-2 rounded-xl text-xs font-medium ${
                        filters.strap === strap.id
                          ? 'bg-[#D4AF37] text-black font-semibold'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {strap.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="font-serif-luxury text-xs uppercase tracking-widest font-bold text-slate-900">
                    Max Price
                  </label>
                  <span className="font-serif-luxury font-bold text-sm text-[#B8860B]">
                    ${filters.maxPrice.toLocaleString()}
                  </span>
                </div>
                <input 
                  type="range"
                  min="2000"
                  max="15000"
                  step="500"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-light">
                  <span>$2,000</span>
                  <span>$15,000</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex gap-3">
              <button
                onClick={resetFilters}
                className="w-1/3 py-3 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-2/3 py-3 rounded-xl bg-[#121212] text-[#D4AF37] text-xs uppercase tracking-wider font-bold hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
