import { useState, useEffect } from "react";
// Deployment trigger: 2026-03-07 16:00
import { Link, useNavigate, useLocation, Routes, Route } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Instagram, Facebook, Twitter, Heart, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './App.css';
import logo from './assets/logo.png';

// Context
import { CartProvider, useCart } from './context/CartContext';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Story from './pages/Story';
import Policies from './pages/Policies';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Promotions from './pages/Promotions';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { cartTotalCount } = useCart();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'vi' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container header-content">
        <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>

        <Link to="/" className="logo-container">
          <img src={logo} alt="Bối." className="brand-logo" />
        </Link>

        <nav className={`main-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="nav-links">
            <Link to="/" className={isActive('/')}>{t('common.home')}</Link>
            <Link to="/shop" className={isActive('/shop') || location.pathname.includes('/shop') ? 'active' : ''}>{t('common.shop')}</Link>
            <Link to="/promotions" className={`text-sale ${isActive('/promotions')}`}>{t('common.promotions')}</Link>
            <Link to="/story" className={isActive('/story')}>{t('common.story')}</Link>
            <Link to="/contact" className={isActive('/contact')}>{t('common.contact')}</Link>
          </div>
        </nav>

        <div className="header-actions">
          <form className="desktop-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder={t('common.search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn"><Search size={18} /></button>
          </form>

          <button className="lang-toggle-btn" onClick={toggleLanguage} title="Switch Language">
            <Languages size={20} />
            <span className="lang-code">{i18n.language.toUpperCase()}</span>
          </button>

          <div className="divider"></div>

          <div className="header-icons">
            <Link to="/orders" className="icon-wrapper desktop-only" title="My Orders">
              <User size={20} />
            </Link>
            <Link to="/cart" className="icon-wrapper cart-icon" title="View Cart">
              <ShoppingCart size={20} />
              {cartTotalCount > 0 && <span className="cart-badge">{cartTotalCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="brand-col">
          <img src={logo} alt="Bối." className="footer-logo" />
          <p className="footer-desc">{t('footer.desc')} <Heart size={14} className="inline-heart" fill="currentColor" /></p>
          <div className="social-links">
            <a href="#"><Instagram size={18} /></a>
            <a href="#"><Facebook size={18} /></a>
            <a href="#"><Twitter size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t('footer.explore')}</h4>
          <Link to="/shop">{t('common.view_all')}</Link>
          <Link to="/promotions">{t('common.promotions')}</Link>
          <Link to="/story">{t('common.story')}</Link>
        </div>

        <div className="footer-col">
          <h4>{t('footer.customer_care')}</h4>
          <Link to="/contact">{t('common.contact')}</Link>
          <Link to="/orders">{t('common.track_order')}</Link>
          <Link to="/policies">{t('common.shipping_policy')}</Link>
          <Link to="/policies">{t('common.returns_exchanges')}</Link>
          <Link to="/policies">{t('common.faq')}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2026 Bối. Handcrafted with love.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <CartProvider>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Category />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/story" element={<Story />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
