import { useShop } from '../context/ShopContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { ShoppingBag, Trash2, ArrowRight, Truck, Lock } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartSubtotal, navigateTo } = useShop();
  const shippingFee = cartSubtotal >= 5000 || cart.length === 0 ? 0 : 150;
  const estimatedTax = Math.round(cartSubtotal * 0.05);
  const total = cartSubtotal + shippingFee + estimatedTax;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-8 text-left">
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
            Order Review
          </span>
          <h1 className="font-serif-luxury text-3xl font-extrabold text-slate-900">
            Shopping Bag ({cart.reduce((t, i) => t + i.quantity, 0)})
          </h1>
        </div>
        <button
          onClick={() => navigateTo('shop')}
          className="text-xs text-[#B8860B] font-bold uppercase tracking-wider hover:underline mt-2 sm:mt-0"
        >
          ← Continue Shopping
        </button>
      </div>
      {cart.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 max-w-xl mx-auto my-8 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif-luxury text-xl font-bold text-slate-800">Your Shopping Bag is Empty</h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto font-light">
            Browse the Crown & Co. collection to select your handcrafted timepiece.
          </p>
          <div>
            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center gap-2 bg-[#121212] text-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors"
            >
              Explore Collection
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <img
                    src={item.product.mainImage}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-slate-50 border border-slate-200 flex-shrink-0 cursor-pointer"
                    onClick={() => navigateTo('product-detail', item.product.id)}
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] text-[#B8860B] uppercase tracking-wider font-semibold">
                      {item.product.category}'s Watch
                    </span>
                    <h3
                      onClick={() => navigateTo('product-detail', item.product.id)}
                      className="font-serif-luxury text-base sm:text-lg font-bold text-slate-900 truncate cursor-pointer hover:text-[#B8860B]"
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-light truncate">
                      {item.product.specifications?.movement || item.product.tagline}
                    </p>
                    <span className="font-serif-luxury text-sm font-bold text-slate-900 block sm:hidden pt-1">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                  <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item.product.id, -1)}
                      className="px-3 py-1 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, 1)}
                      className="px-3 py-1 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-serif-luxury text-lg font-extrabold text-slate-900 hidden sm:block">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-serif-luxury text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                Order Summary
              </h3>
              <div className="space-y-3 text-xs text-slate-600 font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-serif-luxury font-bold text-slate-900">${cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span className="font-semibold text-slate-800">${estimatedTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Express Shipping</span>
                  <span className="text-emerald-700 font-semibold">{shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-serif-luxury text-sm font-bold text-slate-900">Total</span>
                  <span className="font-serif-luxury text-2xl font-extrabold text-[#B8860B]">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => navigateTo('checkout')}
                className="w-full bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="space-y-2 text-[11px] text-slate-400 font-light pt-2">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>256-Bit SSL Encrypted Transaction</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Includes Insured Transit Insurance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
