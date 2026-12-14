import { useState, useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import Navbar from './components/layout/Navbar';
import MobileMenu from './components/layout/MobileMenu';
import Footer from './components/layout/Footer';
import Toast from './components/layout/Toast';
import CartDrawer from './components/cart/CartDrawer';
import QuickViewModal from './components/product/QuickViewModal';
import SearchModal from './components/search/SearchModal';
import SplashLoader from './components/common/SplashLoader';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminLoginModal from './components/admin/AdminLoginModal';

function MainLayout() {
  const { currentPage } = useShop();
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'shop':
      case 'men':
      case 'women':
        return <Shop />;
      case 'product-detail':
        return <ProductDetail />;
      case 'wishlist':
        return <WishlistPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF9F6] text-[#1E293B]">
      <Navbar />
      <MobileMenu />
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <AdminLoginModal />
      <Toast />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ShopProvider>
      {loading && <SplashLoader />}
      <MainLayout />
    </ShopProvider>
  );
}
