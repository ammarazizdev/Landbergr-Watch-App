import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import RelatedProducts from '../components/product/RelatedProducts';
import { Heart, ShoppingBag, Star, ShieldCheck, Truck, ChevronDown, ChevronUp, Check, Award } from 'lucide-react';

export default function ProductDetail() {
  const { PRODUCTS, selectedProductId, addToCart, toggleWishlist, isWishlisted, navigateTo } = useShop();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedAccordion, setExpandedAccordion] = useState('shipping');

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const wishlisted = isWishlisted(product.id);

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.mainImage];

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    navigateTo('checkout');
  };

  const discountPercentage = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-12 text-left">
      <Breadcrumbs items={[
        { label: 'Watches', page: 'shop' },
        { label: `${product.category}'s`, page: product.category },
        { label: product.name }
      ]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 space-y-4 sticky top-28">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-md group">
            <img 
              src={gallery[selectedImageIdx] || product.mainImage} 
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#121212] text-[#D4AF37] text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-full shadow-lg border border-[#D4AF37]/40">
                {product.badge}
              </span>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 bg-white ${
                    selectedImageIdx === idx 
                      ? 'border-[#D4AF37] scale-105 shadow-md' 
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200 text-center">
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <Award className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-700 block">Swiss Movement</span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-700 block">Sapphire Crystal</span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <Truck className="w-5 h-5 text-[#D4AF37] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-700 block">Insured Delivery</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="uppercase tracking-widest font-semibold text-[#B8860B]">
                Crown & Co. • {product.category}'s Horology
              </span>
              <div className="flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400">({product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {product.name}
            </h1>

            <p className="font-serif-luxury text-sm text-slate-500 italic">
              "{product.tagline}"
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-serif-luxury text-3xl font-extrabold text-slate-900">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base text-slate-400 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
                {discountPercentage > 0 && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    Save {discountPercentage}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Includes luxury presentation box, certificate of authenticity & taxes.</p>
            </div>

            {product.inStock && (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> In Stock
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-3 text-xs bg-[#FAF9F6] p-4 rounded-2xl border border-slate-200">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Case Diameter</span>
              <span className="font-semibold text-slate-800">{product.specifications?.caseDiameter}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Water Resistance</span>
              <span className="font-semibold text-slate-800">{product.specifications?.waterResistance}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Strap Material</span>
              <span className="font-semibold text-slate-800">{product.specifications?.strapMaterial}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Dial Color</span>
              <span className="font-semibold text-slate-800">{product.specifications?.dialColor}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-3 text-slate-600 hover:bg-slate-100 font-bold text-sm"
                >
                  -
                </button>
                <span className="px-4 text-sm font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-3 text-slate-600 hover:bg-slate-100 font-bold text-sm"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md active:scale-98"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Bag</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition-all ${
                  wishlisted 
                    ? 'bg-rose-50 border-rose-300 text-rose-600' 
                    : 'border-slate-300 text-slate-600 hover:bg-slate-100'
                }`}
                title="Favorite"
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-slate-900 font-extrabold text-xs uppercase tracking-[0.2em] py-4 rounded-xl transition-all shadow-lg shadow-[#D4AF37]/20"
            >
              Buy Now — Express Checkout
            </button>
          </div>

          <div className="border-t border-slate-200 pt-6 space-y-3">
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 'specs' ? '' : 'specs')}
                className="w-full p-4 flex justify-between items-center text-xs uppercase font-bold tracking-wider text-slate-900"
              >
                <span>Full Horological Specifications</span>
                {expandedAccordion === 'specs' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {expandedAccordion === 'specs' && (
                <div className="p-4 pt-0 text-xs space-y-2 text-slate-600 border-t border-slate-100">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-400">Movement:</span>
                    <span className="font-semibold">{product.specifications?.movement}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-400">Case Material:</span>
                    <span className="font-semibold">{product.specifications?.caseMaterial}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-400">Glass Crystal:</span>
                    <span className="font-semibold">{product.specifications?.glass}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-400">Case Thickness:</span>
                    <span className="font-semibold">{product.specifications?.caseThickness}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 'shipping' ? '' : 'shipping')}
                className="w-full p-4 flex justify-between items-center text-xs uppercase font-bold tracking-wider text-slate-900"
              >
                <span>Complimentary Shipping & Returns</span>
                {expandedAccordion === 'shipping' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {expandedAccordion === 'shipping' && (
                <div className="p-4 pt-0 text-xs text-slate-600 space-y-2 border-t border-slate-100 font-light leading-relaxed">
                  <p>• All Crown & Co. timepieces are dispatched via insured express courier service with signature required upon delivery.</p>
                  <p>• We offer a 30-day complimentary return or exchange privilege for unworn items in original packaging.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts currentProductId={product.id} category={product.category} />
    </div>
  );
}
