import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { CheckCircle2, Lock, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import { OWNER_INFO } from '../data/products';

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, navigateTo } = useShop();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    notes: ''
  });

  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shippingFee = cartSubtotal >= 5000 || cart.length === 0 ? 0 : 150;
  const estimatedTax = Math.round(cartSubtotal * 0.05);
  const grandTotal = cartSubtotal + shippingFee + estimatedTax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email || !formData.address) {
      alert("Please fill in all required customer and shipping fields.");
      return;
    }

    const generatedId = `CRN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setIsOrderPlaced(true);
  };

  const handleFinish = () => {
    clearCart();
    setIsOrderPlaced(false);
    navigateTo('home');
  };

  if (cart.length === 0 && !isOrderPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif-luxury text-2xl font-bold text-slate-800">Your Shopping Bag is Empty</h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto font-light">Please add watches to your bag before proceeding to checkout.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="bg-[#121212] text-[#D4AF37] px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-8 text-left">
      <Breadcrumbs items={[
        { label: 'Shopping Bag', page: 'cart' },
        { label: 'Checkout' }
      ]} />

      <div className="border-b border-slate-200 pb-4 flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
            Secure Horological Order
          </span>
          <h1 className="font-serif-luxury text-3xl font-extrabold text-slate-900">
            Crown & Co. Checkout
          </h1>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-light">
          <Lock className="w-4 h-4 text-[#D4AF37]" />
          <span>256-Bit SSL Encrypted Protocol</span>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-lg font-bold text-slate-900 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>1. Customer Information</span>
              <span className="text-[10px] text-[#B8860B] uppercase font-semibold">Required</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Muhammad Ammar Aziz"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="0331 7207711"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Crown@gmail.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
              <p className="text-[10px] text-slate-400 mt-1">Your order receipt & tracking details will be emailed here.</p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-lg font-bold text-slate-900 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>2. Insured Shipping Address</span>
              <span className="text-[10px] text-[#B8860B] uppercase font-semibold">Direct Dispatch</span>
            </h3>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Street Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="House / Apartment / Suite, Street Name"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Lahore / Geneva"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Province / State</label>
                <input
                  type="text"
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  placeholder="Punjab / Geneva Canton"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="54000"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Delivery Notes (Optional)</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                placeholder="Special instructions for concierge delivery..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#121212] text-white p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6 sticky top-28">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-serif-luxury text-xl font-bold text-white">Order Summary</h3>
              <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-widest">
                {cart.reduce((t, i) => t + i.quantity, 0)} Items
              </span>
            </div>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3 text-xs">
                  <img src={item.product.mainImage} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-900 border border-slate-800 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif-luxury font-bold text-white truncate">{item.product.name}</p>
                    <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-serif-luxury font-semibold text-[#D4AF37]">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-slate-300 pt-4 border-t border-slate-800 font-light">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-serif-luxury font-semibold text-white">${cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5%)</span>
                <span className="font-semibold text-white">${estimatedTax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Express Courier</span>
                <span className="text-[#D4AF37] font-semibold">{shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline text-white">
                <span className="font-serif-luxury text-base font-bold">Grand Total</span>
                <span className="font-serif-luxury text-2xl font-extrabold text-[#D4AF37]">
                  ${grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-amber-400 text-slate-900 font-extrabold text-xs uppercase tracking-[0.2em] py-4 rounded-xl transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2"
            >
              <span>Place Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-light pt-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Complimentary Geneva Concierge Support</span>
            </div>
          </div>
        </div>
      </form>

      {isOrderPlaced && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" />

          <div className="relative bg-white rounded-3xl max-w-lg w-full p-8 text-center space-y-6 z-10 shadow-2xl animate-fade-in-up border border-[#D4AF37]">
            <div className="w-16 h-16 rounded-full bg-[#121212] text-[#D4AF37] flex items-center justify-center mx-auto shadow-xl border border-[#D4AF37]/50">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#B8860B]">
                CONGRATULATIONS
              </span>
              <h2 className="font-serif-luxury text-2xl font-extrabold text-slate-900">
                Order Successfully Placed
              </h2>
              <p className="text-xs text-slate-500 font-light pt-1">
                Thank you, <strong className="text-slate-800">{formData.fullName}</strong>. Your Crown & Co. order has been confirmed and submitted to our Geneva horology team.
              </p>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Order ID:</span>
                <strong className="font-serif-luxury font-bold text-slate-900">{orderId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Owner Contact:</span>
                <span className="font-medium text-slate-900">{OWNER_INFO.name} ({OWNER_INFO.phone})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Dispatch Email:</span>
                <span className="font-medium text-slate-900">{formData.email}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 font-bold text-slate-900">
                <span>Total Amount Paid:</span>
                <span className="font-serif-luxury text-sm text-[#B8860B]">${grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full bg-[#121212] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-widest py-3.5 rounded-full transition-all"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
