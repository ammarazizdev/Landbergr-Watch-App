import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, navigateTo } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const discountPercentage = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="group relative bg-white rounded-2xl p-3 sm:p-4 border border-[#E2E8F0] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FAFAF7] mb-3 cursor-pointer"
           onClick={() => navigateTo('product-detail', product.id)}>
        <img 
          src={isHovered && product.hoverImage ? product.hoverImage : product.mainImage} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-sm ${
              product.badge === 'Sale' 
                ? 'bg-rose-900 text-rose-100' 
                : product.badge === 'New' 
                ? 'bg-[#121212] text-[#D4AF37]' 
                : 'bg-[#B8860B] text-white'
            }`}>
              {product.badge}
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white shadow-sm">
              -{discountPercentage}%
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
            wishlisted 
              ? 'bg-white text-rose-600 shadow-md scale-110' 
              : 'bg-white/80 text-slate-600 hover:bg-white hover:text-rose-500 hover:scale-105 shadow-sm'
          }`}
          title={wishlisted ? "Remove from Favorites" : "Add to Favorites"}
          aria-label="Toggle wishlist product"
        >
          <Heart className={`w-4 h-4 transition-transform ${wishlisted ? 'fill-rose-500 text-rose-500 scale-110' : ''}`} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setQuickViewProduct(product);
          }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#121212]/90 hover:bg-[#121212] text-white text-xs font-medium px-4 py-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1.5 shadow-lg z-10"
        >
          <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Quick View</span>
        </button>
      </div>

      <div className="space-y-1.5 text-left px-1">
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-light">
          <span className="uppercase tracking-wider font-medium text-[#B8860B]">{product.category}'s Watch</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-700">{product.rating}</span>
          </div>
        </div>

        <h3 
          onClick={() => navigateTo('product-detail', product.id)}
          className="font-serif-luxury text-slate-900 font-bold text-sm sm:text-base leading-snug cursor-pointer hover:text-[#B8860B] transition-colors line-clamp-1"
        >
          {product.name}
        </h3>

        <p className="text-[11px] text-slate-500 line-clamp-1 font-light">
          {product.tagline}
        </p>

        <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif-luxury text-slate-900 font-extrabold text-base sm:text-lg">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#121212] hover:bg-[#B8860B] text-white p-2.5 sm:px-3 sm:py-2 rounded-xl transition-all duration-300 flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Add to Shopping Bag"
            aria-label="Add product to cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4AF37] group-hover:text-white" />
            <span className="hidden sm:inline text-xs font-medium tracking-wide">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
