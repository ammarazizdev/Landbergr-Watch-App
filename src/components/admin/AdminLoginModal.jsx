import { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Crown, Lock, User, X, KeyRound, ShieldAlert } from 'lucide-react';

export default function AdminLoginModal() {
  const { isAdminLoginModalOpen, setIsAdminLoginModalOpen, loginAdmin } = useShop();

  const [username, setUsername] = useState('Ammar');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isAdminLoginModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!username || !password) {
      setErrorMsg('Please enter both admin username and password');
      return;
    }

    try {
      setIsLoading(true);
      await loginAdmin(username, password);
      setPassword('');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid admin credentials. Use username: Ammar, password: Ammar 786');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={() => setIsAdminLoginModalOpen(false)}
      />

      <div className="relative bg-[#121212] text-white rounded-3xl shadow-2xl max-w-md w-full p-8 z-10 animate-fade-in-up border border-[#D4AF37]/40 text-left space-y-6">
        
        <button 
          onClick={() => setIsAdminLoginModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37] text-[#121212] flex items-center justify-center mx-auto shadow-xl">
            <Crown className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37]">
              EXECUTIVE ATELIER ACCESS
            </span>
            <h2 className="font-serif-luxury text-2xl font-bold text-white mt-0.5">
              Admin Portal Sign In
            </h2>
            <p className="text-xs text-slate-400 font-light mt-1">
              Authorized horology personnel only.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-950/80 border border-rose-600/50 rounded-xl text-rose-200 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Admin Username</span>
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. Ammar"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (e.g. Ammar 786)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#D4AF37] hover:bg-amber-400 text-slate-900 font-extrabold text-xs uppercase tracking-[0.2em] py-3.5 rounded-xl transition-all shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 mt-4"
          >
            <Lock className="w-4 h-4" />
            <span>{isLoading ? 'Verifying Credentials...' : 'Unlock Executive Access'}</span>
          </button>
        </form>

        <div className="pt-2 text-center border-t border-slate-800 text-[11px] text-slate-400 font-light">
          Initial Username: <strong className="text-white">Ammar</strong> | Password: <strong className="text-white">Ammar 786</strong>
        </div>

      </div>
    </div>
  );
}
