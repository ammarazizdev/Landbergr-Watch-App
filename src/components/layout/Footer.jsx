import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Crown, Phone, Mail, MapPin, ArrowRight, ShieldCheck, Clock, Award, Globe, Share2 } from 'lucide-react';
import { OWNER_INFO } from '../../data/products';

export default function Footer() {
  const { navigateTo, showToast } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    showToast("VIP Invitation Sent", "Thank you for joining Crown & Co. Exclusive Circle.", "success");
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#121212] text-slate-300 pt-16 pb-12 border-t border-[#D4AF37]/20 relative overflow-hidden">
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-slate-800 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-white font-medium text-sm tracking-wider uppercase">Swiss Craftsmanship</h4>
              <p className="text-xs text-slate-400 mt-1">Hand-assembled precision with 5-year guarantee</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-white font-medium text-sm tracking-wider uppercase">Express Insured Delivery</h4>
              <p className="text-xs text-slate-400 mt-1">Complimentary worldwide insured dispatch</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-white font-medium text-sm tracking-wider uppercase">Concierge Service</h4>
              <p className="text-xs text-slate-400 mt-1">Direct support from horological advisors</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
                <Crown className="w-4 h-4" />
              </div>
              <span className="font-serif-luxury text-xl font-bold tracking-widest text-white">
                CROWN & CO.
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              "Timeless design. Refined craftsmanship." <br/>
              Dedicated to creating luxury timepieces that transcend fashion and represent the highest standards of Swiss horology.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#website" title="Geneva Portal" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-[#D4AF37] hover:bg-slate-700 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#share" title="Share Crown & Co." className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-[#D4AF37] hover:bg-slate-700 transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif-luxury text-white font-semibold text-xs tracking-widest uppercase mb-4 text-[#D4AF37]">
              Explore Collection
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors">All Watches</button>
              </li>
              <li>
                <button onClick={() => navigateTo('men')} className="hover:text-white transition-colors">Men's Collection</button>
              </li>
              <li>
                <button onClick={() => navigateTo('women')} className="hover:text-white transition-colors">Women's Collection</button>
              </li>
              <li>
                <button onClick={() => navigateTo('wishlist')} className="hover:text-white transition-colors">Your Favorites</button>
              </li>
              <li>
                <button onClick={() => navigateTo('cart')} className="hover:text-white transition-colors">Shopping Bag</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif-luxury text-white font-semibold text-xs tracking-widest uppercase mb-4 text-[#D4AF37]">
              Owner & Contact Details
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div>
                <p className="text-white font-medium">{OWNER_INFO.name}</p>
                <p className="text-[11px] text-slate-400">{OWNER_INFO.role}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <a href={`tel:${OWNER_INFO.phone}`} className="hover:text-white transition-colors">{OWNER_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <a href={`mailto:${OWNER_INFO.email}`} className="hover:text-white transition-colors">{OWNER_INFO.email}</a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span className="text-[11px] text-slate-400 leading-snug">
                  Crown Concierge Hub • Geneva & International
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif-luxury text-white font-semibold text-xs tracking-widest uppercase mb-4 text-[#D4AF37]">
              The Crown Circle
            </h4>
            <p className="text-xs text-slate-400 mb-3 font-light leading-relaxed">
              Subscribe for private previews, haute horlogerie releases, and bespoke invitations.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
                <button 
                  type="submit"
                  className="absolute right-1.5 top-1.5 bg-[#D4AF37] text-black p-1.5 rounded-md hover:bg-amber-400 transition-colors"
                  title="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-light">
          <p>© {new Date().getFullYear()} Crown & Co. All rights reserved. Designed for Haute Horlogerie enthusiasts.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-slate-300 cursor-pointer">Shipping & Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
