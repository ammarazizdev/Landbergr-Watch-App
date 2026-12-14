import { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { Search, Heart, ShoppingBag, Menu, X, Crown } from 'lucide-react';

export default function Navbar() {
  const {
    currentPage,
    navigateTo,
    cartCount,
    wishlistCount,
    setIsSearchOpen,
    setIsCartOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Watches' },
    { id: 'men', label: 'Men' },
    { id: 'women', label: 'Women' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
    { id: 'admin', label: 'Admin' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0] py-3.5'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        <div className="flex items-center lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-800 hover:text-[#D4AF37] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div className="flex items-center">
          <button
            onClick={() => cc('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-[#121212] text-[#D4AF37] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300 border border-[#D4AF37]/40">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-widest text-slate-900 block leading-none">
                CROWN & CO.
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#B8860B] uppercase font-medium block mt-0.5">
                Haute Horlogerie
              </span>
            </div>
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`relative py-1 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 focus:outline-none ${isActive ? 'text-[#B8860B] font-semibold' : 'text-slate-700 hover:text-[#B8860B]'
                  }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37] rounded-full animate-fade-in-up" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-slate-700 hover:text-[#B8860B] transition-colors relative focus:outline-none"
            title="Search Watches"
            aria-label="Open search dialog"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => navigateTo('wishlist')}
            className="p-2 text-slate-700 hover:text-[#B8860B] transition-colors relative focus:outline-none"
            title="Your Favorites"
            aria-label="View favorite watches"
          >
            <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#D4AF37] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="p-2 text-slate-700 hover:text-[#B8860B] transition-colors relative focus:outline-none group"
            title="Shopping Bag"
            aria-label="Open shopping cart drawer"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#121212] text-[#D4AF37] border border-[#D4AF37]/50 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
