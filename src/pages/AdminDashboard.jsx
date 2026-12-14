import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { uploadImageToCloudinary, createWatchProduct } from '../services/api';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { Crown, Upload, Plus, Check, LogOut, KeyRound, ShieldCheck, Lock } from 'lucide-react';

export default function AdminDashboard() {
  const { 
    PRODUCTS, 
    loadProducts,
    showToast, 
    navigateTo, 
    isAdminLoggedIn, 
    adminUser, 
    logoutAdmin, 
    changeAdminPassword,
    setIsAdminLoginModalOpen 
  } = useShop();

  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory', 'add-watch', 'settings'

  // New Watch Form State
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    category: 'men',
    style: 'dress',
    price: '',
    originalPrice: '',
    badge: 'New',
    description: '',
    movement: 'Swiss Ronda Quartz',
    caseDiameter: '40mm',
    glass: 'Sapphire Crystal',
    strapMaterial: 'Leather',
    dialColor: 'Silver',
    inStock: true
  });

  const [mainImageFile, setMainImageFile] = useState(null);
  const [hoverImageFile, setHoverImageFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Change Password State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPass, setIsChangingPass] = useState(false);

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-xl mx-auto px-4 pt-32 pb-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#121212] text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center mx-auto shadow-xl">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="font-serif-luxury text-3xl font-extrabold text-slate-900">
          Executive Access Protected
        </h2>
        <p className="text-xs text-slate-500 font-light max-w-md mx-auto">
          The Admin Portal is restricted to authorized Crown & Co. personnel. Please sign in with your credentials (Username: <strong>Ammar</strong>, Password: <strong>Ammar 786</strong>).
        </p>
        <button
          onClick={() => setIsAdminLoginModalOpen(true)}
          className="bg-[#121212] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all shadow-lg"
        >
          Sign In to Admin Portal
        </button>
      </div>
    );
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddWatchSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert("Please fill in watch name and price.");
      return;
    }

    try {
      setIsUploading(true);
      showToast("Uploading Media...", "Uploading watch photos to Cloudinary CDN.", "info");

      let mainImageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85";
      let hoverImageUrl = "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85";

      if (mainImageFile) {
        mainImageUrl = await uploadImageToCloudinary(mainImageFile);
      }
      if (hoverImageFile) {
        hoverImageUrl = await uploadImageToCloudinary(hoverImageFile);
      }

      const watchPayload = {
        name: formData.name,
        tagline: formData.tagline,
        category: formData.category,
        style: formData.style,
        price: parseFloat(formData.price),
        original_price: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        badge: formData.badge,
        is_new: formData.badge === 'New',
        is_bestseller: formData.badge === 'Best Seller',
        is_sale: formData.badge === 'Sale',
        main_image: mainImageUrl,
        hover_image: hoverImageUrl,
        gallery: [mainImageUrl, hoverImageUrl],
        description: formData.description,
        specifications: {
          movement: formData.movement,
          caseDiameter: formData.caseDiameter,
          glass: formData.glass,
          strapMaterial: formData.strapMaterial,
          dialColor: formData.dialColor
        },
        case_color: 'Silver',
        strap_type: formData.strapMaterial,
        in_stock: formData.inStock
      };

      await createWatchProduct(watchPayload);
      if (loadProducts) await loadProducts();

      showToast("Watch Published", `${formData.name} successfully saved to Supabase & Cloudinary!`, "success");

      setFormData({
        name: '',
        tagline: '',
        category: 'men',
        style: 'dress',
        price: '',
        originalPrice: '',
        badge: 'New',
        description: '',
        movement: 'Swiss Ronda Quartz',
        caseDiameter: '40mm',
        glass: 'Sapphire Crystal',
        strapMaterial: 'Leather',
        dialColor: 'Silver',
        inStock: true
      });
      setMainImageFile(null);
      setHoverImageFile(null);
    } catch (err) {
      console.error('Watch publish failed:', err);
      alert(`Publish Failed: ${err.message}`);
      showToast("Publish Failed", err.message, "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    if (newPassword.length < 4) {
      alert("Password must be at least 4 characters.");
      return;
    }

    try {
      setIsChangingPass(true);
      await changeAdminPassword(newPassword);
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      alert(err.message || 'Failed to update password');
    } finally {
      setIsChangingPass(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-8 text-left">
      <Breadcrumbs items={[{ label: 'Admin Portal' }]} />
      {/* Admin Title Header */}
      <div className="bg-[#121212] text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#D4AF37]/30 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37] text-[#121212] flex items-center justify-center font-bold">
            <Crown className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37]">
              EXECUTIVE ATELIER CONTROL
            </span>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-extrabold text-white">
              Welcome, {adminUser.full_name || 'Ammar'}
            </h1>
          </div>
        </div>

        {/* Tab Controls & Logout */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'inventory' ? 'bg-[#D4AF37] text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Inventory ({PRODUCTS.length})
          </button>

          <button
            onClick={() => setActiveTab('add-watch')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'add-watch' ? 'bg-[#D4AF37] text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Add Watch</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'bg-[#D4AF37] text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Security Settings</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors flex items-center gap-1 ml-2"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
      {/* TAB 1: INVENTORY MANAGER */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-500 font-light border-b border-slate-200 pb-3">
            <span>Live Catalog ({PRODUCTS.length} Models)</span>
            <span className="text-[#B8860B] font-semibold">Supabase & Cloudinary Synced</span>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF9F6] border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                  <tr>
                    <th className="p-4">Watch</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Style</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Badge</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRODUCTS.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-12 text-center text-slate-500 font-light">
                        No watches found in Supabase database. Click <strong>+ Add Watch</strong> to publish your first timepiece!
                      </td>
                    </tr>
                  ) : (
                    PRODUCTS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={p.mainImage} alt="" className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200" />
                          <div>
                            <p className="font-serif-luxury font-bold text-slate-900">{p.name}</p>
                            <p className="text-[10px] text-slate-400 truncate max-w-xs">{p.tagline}</p>
                          </div>
                        </td>
                        <td className="p-4 capitalize font-medium text-slate-700">{p.category}'s</td>
                        <td className="p-4 capitalize text-slate-600">{p.style}</td>
                        <td className="p-4 font-serif-luxury font-bold text-slate-900">${p.price?.toLocaleString()}</td>
                        <td className="p-4">
                          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {p.badge || 'Standard'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-emerald-700 font-semibold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> In Stock
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => navigateTo('product-detail', p.id)}
                            className="text-[#B8860B] hover:underline font-semibold"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ADD NEW WATCH FORM */}
      {activeTab === 'add-watch' && (
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm max-w-3xl mx-auto space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#B8860B]">
              ATELIER INGESTION
            </span>
            <h2 className="font-serif-luxury text-2xl font-bold text-slate-900 mt-0.5">
              Publish New Luxury Watch
            </h2>
            <p className="text-xs text-slate-500 font-light">
              Watch images will be processed by Cloudinary CDN and stored in Supabase database.
            </p>
          </div>

          <form onSubmit={handleAddWatchSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Watch Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="e.g. Crown Sovereign Gold"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Tagline</label>
                <input
                  type="text"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleFormChange}
                  placeholder="e.g. 18k Champagne gold tourbillon."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="men">Men's Watch</option>
                  <option value="women">Women's Watch</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Style *</label>
                <select
                  name="style"
                  value={formData.style}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="dress">Dress</option>
                  <option value="chronograph">Chronograph</option>
                  <option value="automatic">Automatic</option>
                  <option value="minimalist">Minimalist</option>
                  <option value="sport">Sport</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Badge</label>
                <select
                  name="badge"
                  value={formData.badge}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="New">New Arrival</option>
                  <option value="Best Seller">Best Seller</option>
                  <option value="Sale">Sale</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Price ($ USD) *</label>
                <input
                  type="number"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleFormChange}
                  placeholder="3450"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Original Price (If Discounted)</label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleFormChange}
                  placeholder="3950"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-slate-200 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B] block">
                Cloudinary Photo Upload
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Main Watch Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setMainImageFile(e.target.files[0])}
                    className="text-xs text-slate-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Hover Watch Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setHoverImageFile(e.target.files[0])}
                    className="text-xs text-slate-600"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Product Description</label>
              <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleFormChange}
                placeholder="An homage to classic horology with polished steel indices..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading to Cloudinary...' : 'Publish Watch to Supabase'}</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: SECURITY & PASSWORD SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm max-w-xl mx-auto space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#B8860B]">
              SUPABASE CREDENTIALS PERSISTENCE
            </span>
            <h2 className="font-serif-luxury text-2xl font-bold text-slate-900 mt-0.5">
              Change Admin Password
            </h2>
            <p className="text-xs text-slate-500 font-light">
              Admin Username: <strong className="text-slate-900">{adminUser.username || 'Ammar'}</strong>
            </p>
          </div>

          <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">New Password *</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Confirm New Password *</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isChangingPass}
              className="w-full bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isChangingPass ? 'Updating Supabase Database...' : 'Save New Password'}</span>
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
