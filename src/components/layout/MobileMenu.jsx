import { useShop } from '../../context/ShopContext';
import { Crown, X, ChevronRight, Phone, Mail } from 'lucide-react';
import { OWNER_INFO } from '../../data/products';

export default function MobileMenu() {
  const { isMobileMenuOpen, setIsMobileMenuOpen, navigateTo, currentPage, wishlistCount, cartCount } = useShop();

  if (!isMobileMenuOpen) return null;

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'All Watches' },
    { id: 'men', label: "Men's Collection" },
    { id: 'women', label: "Women's Collection" },
    { id: 'wishlist', label: `Favorites (${wishlistCount})` },
    { id: 'cart', label: `Shopping Bag (${cartCount})` },
    { id: 'about', label: 'About Crown & Co.' },
    { id: 'contact', label: 'Contact Us' }
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#121212] text-white shadow-2xl flex flex-col justify-between z-10 animate-fade-in-up">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <span className="font-serif-luxury text-lg font-bold tracking-widest text-white block leading-none">
                CROWN & CO.
              </span>
              <span className="text-[8px] tracking-[0.2em] text-[#D4AF37] uppercase block mt-0.5">
                Geneva • Fine Watches
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-white"
            aria-label="Close Mobile Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="py-6 px-4 space-y-1 overflow-y-auto flex-1">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-[#D4AF37] text-black font-semibold' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-4 h-4 ${isActive ? 'text-black' : 'text-slate-500'}`} />
              </button>
            );
          })}
        </div>

        <div className="p-6 border-t border-slate-800 bg-[#0A0A0A] text-xs text-slate-400 space-y-2">
          <p className="font-serif-luxury text-white font-semibold tracking-wider uppercase text-[11px] mb-2">
            Owner Contact
          </p>
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{OWNER_INFO.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{OWNER_INFO.email}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
