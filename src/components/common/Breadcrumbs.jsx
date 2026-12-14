import { useShop } from '../../context/ShopContext';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  const { navigateTo } = useShop();

  return (
    <nav className="flex items-center gap-2 text-xs text-slate-500 py-3 font-light">
      <button
        onClick={() => navigateTo('home')}
        className="hover:text-[#B8860B] transition-colors flex items-center gap-1"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </button>
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <ChevronRight className="w-3 h-3 text-slate-400" />
          {item.page ? (
            <button
              onClick={() => navigateTo(item.page)}
              className="hover:text-[#B8860B] transition-colors capitalize"
            >
              {item.label}
            </button>
          ) : (
            <span className="font-semibold text-slate-800 capitalize truncate max-w-[200px]">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
