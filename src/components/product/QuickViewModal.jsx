import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Heart, ShoppingBag, Star, Check, ShieldCheck, ArrowRight } from 'lucide-react';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted, navigateTo } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const wishlisted = isWishlisted(product.id);
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.mainImage];

  const handleClose = () => {
    setQuickViewProduct(null);
    setQuantity(1);
    setSelectedImage(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={handleClose}
      />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden z-10 animate-fade-in-up my-auto border border-[#D4AF37]/30">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors"
          aria-label="Close Quick View"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-6 bg-[#FAFAF7] flex flex-col justify-between">
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-inner mb-4">
              <img 
                src={gallery[selectedImage] || product.mainImage} 
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto justify-center">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? 'border-[#D4AF37] scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 md:p-8 flex flex-col justify-between text-left space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="uppercase tracking-widest font-semibold text-[#B8860B]">{product.category}'s Collection</span>
                <div className="flex items-center gap-1 text-amber-500 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="font-serif-luxury text-2xl font-bold text-slate-900 leading-tight mb-2">
                {product.name}
              </h2>
              <p className="text-xs text-slate-500 font-light leading-relaxed mb-4">
                {product.description}
              </p>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-serif-luxury text-2xl font-extrabold text-slate-900">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <Check className="w-3 h-3" /> In Stock & Ready to Ship
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
                    Backorder Available
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Movement</span>
                  <span className="font-medium line-clamp-1">{product.specifications?.movement}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Glass</span>
                  <span className="font-medium line-clamp-1">{product.specifications?.glass}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-200 text-sm font-semibold"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-bold text-slate-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-200 text-sm font-semibold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(product, quantity);
                    handleClose();
                  }}
                  className="flex-1 bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-semibold text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-all ${
                    wishlisted 
                      ? 'bg-rose-50 border-rose-300 text-rose-600' 
                      : 'border-slate-300 text-slate-600 hover:bg-slate-100'
                  }`}
                  title="Favorite"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-600' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  navigateTo('product-detail', product.id);
                  handleClose();
                }}
                className="w-full text-center text-xs font-semibold text-slate-700 hover:text-[#B8860B] flex items-center justify-center gap-1.5 py-1"
              >
                <span>View Full Specifications & Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-light pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Includes 5-Year Swiss Manufacturer Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
