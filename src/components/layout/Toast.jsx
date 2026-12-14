import { useShop } from '../../context/ShopContext';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast() {
  const { toast, setToast } = useShop();

  if (!toast.show) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-[#D4AF37]" />,
    info: <Info className="w-5 h-5 text-slate-400" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
      <div className="bg-[#121212] text-white px-5 py-4 rounded-xl shadow-2xl border border-[#D4AF37]/30 flex items-center gap-4 min-w-[300px] max-w-md backdrop-blur-lg">
        <div className="flex-shrink-0">
          {icons[toast.type] || icons.success}
        </div>
        <div className="flex-1">
          <p className="font-serif-luxury text-sm font-semibold tracking-wide text-white">{toast.title}</p>
          <p className="text-xs text-slate-300 font-light mt-0.5">{toast.message}</p>
        </div>
        <button 
          onClick={() => setToast(prev => ({ ...prev, show: false }))}
          className="text-slate-400 hover:text-white p-1 transition-colors"
          aria-label="Close toast notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
