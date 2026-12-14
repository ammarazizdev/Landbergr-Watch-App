import { createContext, useContext, useState, useEffect } from 'react';
import { fetchProducts, adminLoginApi, changeAdminPasswordApi } from '../services/api';

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    try {
      const saved = localStorage.getItem('crown_co_admin_auth');
      return saved ? JSON.parse(saved).isAuth === true : false;
    } catch (e) {
      return false;
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('crown_co_admin_auth');
      return saved ? JSON.parse(saved).user : { username: 'Ammar', full_name: 'Muhammad Ammar Aziz' };
    } catch (e) {
      return { username: 'Ammar', full_name: 'Muhammad Ammar Aziz' };
    }
  });

  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('crown_co_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('crown_co_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [filters, setFilters] = useState({
    category: 'all',
    tag: 'all',
    style: 'all',
    strap: 'all',
    maxPrice: 15000,
    searchQuery: '',
    sort: 'featured'
  });

  const [toast, setToast] = useState({
    show: false,
    title: '',
    message: '',
    type: 'success'
  });

  useEffect(() => {
    try {
      localStorage.setItem('crown_co_admin_auth', JSON.stringify({
        isAuth: isAdminLoggedIn,
        user: adminUser
      }));
    } catch (e) {
      console.error(e);
    }
  }, [isAdminLoggedIn, adminUser]);

  const loadProducts = async () => {
    setIsLoadingProducts(true);
    try {
      const fetched = await fetchProducts(filters);
      setProducts(fetched);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [filters.category, filters.sort]);

  useEffect(() => {
    try {
      localStorage.setItem('crown_co_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('crown_co_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (title, message, type = 'success') => {
    setToast({ show: true, title, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3500);
  };

  const loginAdmin = async (username, password) => {
    const adminData = await adminLoginApi(username, password);
    setIsAdminLoggedIn(true);
    setAdminUser(adminData);
    setIsAdminLoginModalOpen(false);
    showToast("Executive Access Granted", `Welcome back, ${adminData.full_name || 'Ammar'}!`, "success");
    setCurrentPage('admin');
    return adminData;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    showToast("Logged Out", "Executive Admin session locked.", "info");
    setCurrentPage('home');
  };

  const changeAdminPassword = async (newPassword) => {
    await changeAdminPasswordApi(adminUser.username || 'Ammar', newPassword);
    showToast("Password Updated", "Admin password successfully saved in Supabase database!", "success");
  };

  const addToCart = (product, quantity = 1, openDrawer = true) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { product, quantity }];
    });

    showToast("Added to Bag", `${product.name} has been added to your shopping bag.`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (productId) => {
    const item = cart.find(i => i.product.id === productId);
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
    if (item) {
      showToast("Removed", `${item.product.name} was removed from your bag.`, 'info');
    }
  };

  const updateQuantity = (productId, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const toggleWishlist = (product) => {
    const isSaved = wishlist.some(id => id === product.id);
    if (isSaved) {
      setWishlist(prev => prev.filter(id => id !== product.id));
      showToast("Removed from Favorites", `${product.name} removed from your wishlist.`, 'info');
    } else {
      setWishlist(prev => [...prev, product.id]);
      showToast("Added to Favorites", `${product.name} saved to your wishlist.`);
    }
  };

  const isWishlisted = (productId) => wishlist.includes(productId);
  const wishlistCount = wishlist.length;

  const navigateTo = (page, productId = null) => {
    if (page === 'admin' && !isAdminLoggedIn) {
      setIsAdminLoginModalOpen(true);
      return;
    }

    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
    if (page === 'men') {
      setFilters(prev => ({ ...prev, category: 'men' }));
    } else if (page === 'women') {
      setFilters(prev => ({ ...prev, category: 'women' }));
    } else if (page === 'shop') {
      setFilters(prev => ({ ...prev, category: 'all' }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const value = {
    PRODUCTS: products,
    products,
    isLoadingProducts,
    loadProducts,
    currentPage,
    setCurrentPage,
    selectedProductId,
    setSelectedProductId,
    isAdminLoggedIn,
    adminUser,
    loginAdmin,
    logoutAdmin,
    changeAdminPassword,
    isAdminLoginModalOpen,
    setIsAdminLoginModalOpen,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    wishlist,
    toggleWishlist,
    isWishlisted,
    wishlistCount,
    isSearchOpen,
    setIsSearchOpen,
    isCartOpen,
    setIsCartOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    quickViewProduct,
    setQuickViewProduct,
    filters,
    setFilters,
    toast,
    setToast,
    showToast,
    navigateTo
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}
