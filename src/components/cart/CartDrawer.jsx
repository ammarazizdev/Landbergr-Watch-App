import { useShop } from '../../context/ShopContext';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartSubtotal, navigateTo } = useShop();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 5000;
  const shippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white text-slate-900 shadow-2xl flex flex-col justify-between z-10 animate-fade-in-up">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#121212] text-[#D4AF37] flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-lg font-bold text-slate-900 leading-none">Your Shopping Bag</h3>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block mt-0.5">Crown & Co. Geneva</span>
            </div>
          </div>

          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="bg-amber-50/70 p-3 px-6 border-b border-amber-100 text-xs text-slate-700">
            <div className="flex items-center justify-between mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 text-[#B8860B]">
                <Truck className="w-4 h-4" />
                {remainingForFreeShipping === 0 ? "Complimentary Insured Shipping Unlocked!" : `Add $${remainingForFreeShipping.toLocaleString()} for Free Insured Express`}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#D4AF37] h-full transition-all duration-500 rounded-full"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="p-6 space-y-4 overflow-y-auto flex-1 text-left">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-serif-luxury text-lg font-bold text-slate-800">Your Bag is Empty</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto font-light">
                Discover our timeless collection of Swiss timepieces and add your preferred model.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop');
                }}
                className="inline-flex items-center gap-2 bg-[#121212] text-[#D4AF37] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.product.id}
                className="flex gap-4 p-3 bg-[#FAF9F6] rounded-2xl border border-slate-200/80 items-center"
              >
                <img 
                  src={item.product.mainImage} 
                  alt={item.product.name} 
                  className="w-18 h-18 object-cover rounded-xl bg-white border border-slate-200 flex-shrink-0 cursor-pointer"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('product-detail', item.product.id);
                  }}
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('product-detail', item.product.id);
                    }}
                    className="font-serif-luxury text-sm font-bold text-slate-900 truncate cursor-pointer hover:text-[#B8860B]"
                  >
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-light truncate">
                    {item.product.tagline}
                  </p>
                  <p className="font-serif-luxury text-sm font-extrabold text-slate-900">
                    ${item.product.price.toLocaleString()}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, -1)}
                        className="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-[#FAF9F6] space-y-4">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-serif-luxury font-bold text-slate-900 text-sm">
                  ${cartSubtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Insured Express Shipping</span>
                <span className="text-emerald-700 font-medium">
                  {remainingForFreeShipping === 0 ? "FREE" : "$150"}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-bold text-slate-900">
                <span className="font-serif-luxury">Estimated Total</span>
                <span className="font-serif-luxury text-lg text-[#B8860B]">
                  ${(cartSubtotal + (remainingForFreeShipping === 0 ? 0 : 150)).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('cart');
                }}
                className="py-3 px-4 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider hover:bg-slate-200 transition-colors"
              >
                View Full Bag
              </button>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="py-3 px-4 rounded-xl bg-[#121212] text-[#D4AF37] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Encrypted 256-Bit SSL Checkout Security</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
