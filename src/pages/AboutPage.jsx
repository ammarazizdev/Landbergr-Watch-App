import { useShop } from '../context/ShopContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { Crown, Award, Gem, Sparkles, ShieldCheck } from 'lucide-react';
import { OWNER_INFO } from '../data/products';
export default function AboutPage() {
  const { navigateTo } = useShop();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-16 text-left">
      <Breadcrumbs items={[{ label: 'About Crown & Co.' }]} />

      <div className="bg-[#121212] text-white p-8 sm:p-16 rounded-3xl relative overflow-hidden text-center space-y-4 border border-[#D4AF37]/30 shadow-2xl">
        <div className="w-14 h-14 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center mx-auto shadow-xl">
          <Crown className="w-7 h-7" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37] block">
          THE HOROLOGICAL HOUSE
        </span>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white leading-tight">
          Crafting Legacies of Time
        </h1>
        <p className="font-serif-luxury text-lg text-slate-300 italic max-w-2xl mx-auto font-light">
          "Crown & Co. was created for those who appreciate timeless design, refined details and the quiet confidence of exceptional style."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8860B]">
            OUR PHILOSOPHY
          </span>
          <h2 className="font-serif-luxury text-3xl font-extrabold text-slate-900 leading-tight">
            Where Precision Meets Pure Elegance
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
            Founded with an unyielding commitment to perfection, Crown & Co. represents the intersection of classical Swiss watchmaking heritage and contemporary luxury minimalism.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
            We believe a watch is far more than a tool to measure hours; it is an intimate expression of character, memory, and personal taste. Every bezel, hand, indices, and strap in our collection is sculpted using surgical grade 316L stainless steel, scratch-proof sapphire crystal, and authentic mechanical movements.
          </p>

          <div className="p-6 bg-amber-50/60 rounded-2xl border border-amber-200/80 space-y-2">
            <p className="font-serif-luxury text-sm font-bold text-slate-900">"Quality is never an accident; it is always the result of intelligent effort."</p>
            <p className="text-xs text-[#B8860B] font-semibold">{OWNER_INFO.name} — {OWNER_INFO.role}</p>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85" 
              alt="Atelier Craftsmanship" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-slate-200">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#B8860B] uppercase block mb-1">
            HOROLOGICAL PILLARS
          </span>
          <h2 className="font-serif-luxury text-3xl font-bold text-slate-900">
            The Crown Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#D4AF37] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif-luxury font-bold text-base text-slate-900">Swiss Movements</h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              Equipped with high-frequency Ronda quartz and mechanical automatic calibres offering up to 72 hours of power reserve.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#D4AF37] flex items-center justify-center">
              <Gem className="w-5 h-5" />
            </div>
            <h3 className="font-serif-luxury font-bold text-base text-slate-900">Sapphire Glass</h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              Synthesized double-domed sapphire crystal with anti-reflective coating guarantees scratch resistance for a lifetime.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#D4AF37] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif-luxury font-bold text-base text-slate-900">316L Surgical Steel</h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              Corrosion-proof marine grade steel hand-polished to mirror perfection and satin brushed finishes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#D4AF37] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif-luxury font-bold text-base text-slate-900">5-Year Warranty</h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              Every creation includes our international 5-year guarantee against manufacturing defects.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#121212] text-white p-8 sm:p-12 rounded-3xl text-center space-y-6">
        <h2 className="font-serif-luxury text-2xl sm:text-4xl font-extrabold text-white">
          Experience the Crown & Co. Difference
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl mx-auto">
          Explore our complete catalog of men's and women's luxury timepieces.
        </p>
        <div>
          <button
            onClick={() => navigateTo('shop')}
            className="bg-[#D4AF37] hover:bg-amber-400 text-slate-900 font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all"
          >
            Explore Watches
          </button>
        </div>
      </div>
    </div>
  );
}
