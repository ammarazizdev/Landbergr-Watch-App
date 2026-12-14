import { Crown } from 'lucide-react';
export default function SplashLoader() {
  return (
    <div className="fixed inset-0 z-50 bg-[#121212] text-white flex flex-col items-center justify-center transition-opacity duration-700">
      <div className="text-center space-y-4 animate-fade-in-up">
        <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center mx-auto shadow-2xl animate-pulse">
          <Crown className="w-8 h-8" />
        </div>
        <div>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-[0.3em] text-white">
            CROWN & CO.
          </h1>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] mt-1 font-medium">
            Haute Horlogerie • Geneva
          </p>
        </div>
        <div className="w-36 h-0.5 bg-slate-800 rounded-full mx-auto overflow-hidden mt-6">
          <div className="h-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
