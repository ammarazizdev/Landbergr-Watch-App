import { useShop } from '../context/ShopContext';
import ProductCard from '../components/product/ProductCard';
import { ArrowRight, Sparkles, ChevronRight } from 'lucide-react';

export default function Home() {
  const { PRODUCTS, navigateTo } = useShop();

  const newArrivals = PRODUCTS.filter(p => p.isNew || p.badge === 'New').slice(0, 4);
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller || p.badge === 'Best Seller').slice(0, 4);
  const mensFeatured = PRODUCTS.filter(p => p.category === 'men').slice(0, 4);
  const womensFeatured = PRODUCTS.filter(p => p.category === 'women').slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-24 bg-[#121212] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=2000&q=90"
            alt="Crown & Co. Luxury Hero"
            className="w-full h-full object-cover object-center opacity-30 hero-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6 animate-fade-in-up py-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#121212]/80 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
              GENEVA HAUTE HORLOGERIE
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            THE ART OF TIME
          </h1>

          <p className="font-serif-luxury text-lg sm:text-2xl text-slate-300 italic max-w-2xl mx-auto font-light">
            "Timeless design. Refined craftsmanship."
          </p>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-light leading-relaxed">
            Handcrafted luxury timepieces designed with uncompromising precision, scratch-resistant sapphire crystal, and Swiss mechanical movements.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={() => navigateTo('men')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D4AF37] text-slate-900 font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-slate-900 transition-all duration-300 shadow-xl shadow-[#D4AF37]/10 flex items-center justify-center gap-2 group"
            >
              <span>Shop Men's Watches</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigateTo('women')}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-600 hover:border-white bg-slate-900/60 backdrop-blur-md text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-slate-900 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Shop Women's Watches</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 text-[10px] uppercase tracking-[0.25em] flex flex-col items-center gap-2">
          <span>Scroll to Discover</span>
          <div className="w-4 h-7 rounded-full border border-slate-600 flex justify-center p-1">
            <div className="w-1 h-2 bg-[#D4AF37] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
            Select Your Gender
          </span>
          <h2 className="font-serif-luxury text-3xl font-bold text-slate-900">
            Explore Curated Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            onClick={() => navigateTo('men')}
            className="group relative h-96 sm:h-[450px] rounded-3xl overflow-hidden shadow-lg cursor-pointer border border-slate-200"
          >
            <img 
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=85" 
              alt="Men's Watches"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-8 text-left text-white">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-1">
                Precision & Authority
              </span>
              <h3 className="font-serif-luxury text-3xl font-bold mb-3">Men's Watches</h3>
              <p className="text-xs text-slate-300 max-w-sm mb-6 font-light">
                Architectural chronographs, automatic tourbillons, and sleek steel dress watches for the modern gentleman.
              </p>
              <div>
                <button className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full group-hover:bg-[#D4AF37] transition-colors">
                  <span>Explore Men's Collection</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigateTo('women')}
            className="group relative h-96 sm:h-[450px] rounded-3xl overflow-hidden shadow-lg cursor-pointer border border-slate-200"
          >
            <img 
              src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=85" 
              alt="Women's Watches"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-8 text-left text-white">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-1">
                Grace & Iridescence
              </span>
              <h3 className="font-serif-luxury text-3xl font-bold mb-3">Women's Watches</h3>
              <p className="text-xs text-slate-300 max-w-sm mb-6 font-light">
                Natural mother-of-pearl, diamond hour markers, and rose gold slim silhouettes designed for timeless elegance.
              </p>
              <div>
                <button className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full group-hover:bg-[#D4AF37] transition-colors">
                  <span>Explore Women's Collection</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
              Latest Novelties
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-slate-900">
              New Arrivals
            </h2>
          </div>
          <button 
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-slate-900 hover:text-[#B8860B] tracking-widest uppercase inline-flex items-center gap-1 mt-2 sm:mt-0 transition-colors"
          >
            <span>View Collection</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-[#121212] text-white py-20 relative overflow-hidden my-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
              BRAND HERITAGE
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              TIME, REFINED.
            </h2>
            <p className="font-serif-luxury text-lg text-slate-300 italic font-light">
              "Crown & Co. was created for those who appreciate timeless design, refined details and the quiet confidence of exceptional style."
            </p>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
              Every timepiece in our atelier undergoes over 120 meticulous assembly steps by Geneva master watchmakers. We select only 316L surgical steel, scratch-resistant sapphire crystal, and anti-magnetic balances to ensure your timepiece survives generations.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-8">
              <div>
                <span className="font-serif-luxury text-3xl font-bold text-[#D4AF37] block">100%</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">Swiss Assembly</span>
              </div>
              <div>
                <span className="font-serif-luxury text-3xl font-bold text-[#D4AF37] block">5 Years</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">International Warranty</span>
              </div>
              <div>
                <span className="font-serif-luxury text-3xl font-bold text-[#D4AF37] block">316L</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">Surgical Steel</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => navigateTo('about')}
                className="px-8 py-3.5 rounded-full border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-widest transition-all"
              >
                Read Our Story
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=1200&q=85" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-6 rounded-2xl hidden sm:block max-w-xs shadow-xl text-left">
              <p className="font-serif-luxury text-xs text-white font-semibold">"Horology is the blend of science and soul."</p>
              <p className="text-[10px] text-[#D4AF37] mt-1 font-medium">— Crown Atelier Geneva</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
              Iconic Favorites
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-slate-900">
              Best Sellers
            </h2>
          </div>
          <button 
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-slate-900 hover:text-[#B8860B] tracking-widest uppercase inline-flex items-center gap-1 mt-2 sm:mt-0 transition-colors"
          >
            <span>View Collection</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
              Gentlemen's Edit
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-slate-900">
              Men's Collection
            </h2>
          </div>
          <button 
            onClick={() => navigateTo('men')}
            className="text-xs font-bold text-slate-900 hover:text-[#B8860B] tracking-widest uppercase inline-flex items-center gap-1 mt-2 sm:mt-0 transition-colors"
          >
            <span>Explore Men's Collection →</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {mensFeatured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
              Feminine Edit
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-slate-900">
              Women's Collection
            </h2>
          </div>
          <button 
            onClick={() => navigateTo('women')}
            className="text-xs font-bold text-slate-900 hover:text-[#B8860B] tracking-widest uppercase inline-flex items-center gap-1 mt-2 sm:mt-0 transition-colors"
          >
            <span>Explore Women's Collection →</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {womensFeatured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}
