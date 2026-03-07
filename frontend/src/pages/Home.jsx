import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Star, Heart, Zap } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import '../App.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();
  const { t } = useTranslation();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const data = await fetchProducts();
        // Just take a few random ones for the homepage
        setFeaturedProducts(data.slice(0, 6));
      } catch (error) {
        console.error("Error loading home products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadFeatured();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-blob-bg"></div>
        <div className="container hero-content">
          <div className="hero-text-area animate-fadeIn">
            <span className="hero-badge">{t('common.promotions')} 🎁</span>
            <h1 className="hero-title">
              {t('home.hero_title')}
            </h1>
            <p className="hero-subtitle">
              {t('home.hero_subtitle')}
            </p>
            <div className="hero-btns">
              <Link to="/shop" className="btn-primary btn-large">{t('home.shop_now')} <ArrowRight size={20} /></Link>
              <Link to="/story" className="btn-outline btn-large">{t('home.view_story')}</Link>
            </div>
          </div>
          <div className="hero-image-area animate-float">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1601612711684-118492c2b3e8?q=80&w=2000&auto=format&fit=crop"
                alt="Cute Accessories Collection"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1200&auto=format&fit=crop';
                  e.target.onerror = null;
                }}
              />
              <div className="image-floating-badge top-right">🌸</div>
              <div className="image-floating-badge bottom-left">✨</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section container">
        <div className="benefits-grid container">
          <div className="benefit-card">
            <div className="benefit-icon"><Star /></div>
            <h3>{t('home.benefits.cute_design')}</h3>
            <p>{t('home.benefits.cute_design_text')}</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon"><Heart /></div>
            <h3>{t('home.benefits.premium_quality')}</h3>
            <p>{t('home.benefits.premium_quality_text')}</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon"><Zap /></div>
            <h3>{t('home.benefits.fast_shipping')}</h3>
            <p>{t('home.benefits.fast_shipping_text')}</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section background-soft">
        <div className="container">
          <h2 className="section-title">{t('home.picks_title')}</h2>

          {isLoading ? (
            <div className="loading-state">Finding magic... ✨</div>
          ) : (
            <div className="products-grid featured-list">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="center-btn">
            <Link to="/shop" className="btn-outline">{t('common.view_all')}</Link>
          </div>
        </div>
      </section>

      <style jsx="true">{`
        .hero-section {
          padding: 6rem 0;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, white, var(--color-bg-tertiary));
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 60px;
        }

        .hero-text-area {
          z-index: 2;
        }

        .hero-text-area h1 {
          font-size: 3.8rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .hero-text-area p {
          font-size: 1.25rem;
          color: var(--color-text-secondary);
          margin-bottom: 2.5rem;
          max-width: 500px;
        }

        .hero-btns {
          display: flex;
          gap: 20px;
        }

        .hero-image-area {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-image-card {
          width: 100%;
          max-width: 500px;
          height: 500px;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: var(--shadow-deep);
          position: relative;
          z-index: 2;
        }

        .hero-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-blob-bg {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--color-accent-light) 0%, rgba(253, 198, 208, 0) 70%);
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.3;
          top: -100px;
          right: -100px;
          z-index: 1;
        }

        .image-floating-badge {
          position: absolute;
          font-size: 3rem;
          z-index: 3;
          animation: float 4s ease-in-out infinite;
        }

        .top-right { top: -20px; right: -20px; }
        .bottom-left { bottom: -20px; left: -20px; animation-delay: 2s; }
        .background-soft {
          background-color: var(--color-bg-tertiary);
          border-radius: 60px 60px 0 0;
        }

        .highlight {
          color: var(--color-accent-primary);
          position: relative;
        }

        .highlight::after {
          content: '✨';
          position: absolute;
          top: -15px;
          right: -25px;
          font-size: 1.5rem;
        }

        .hero-badge {
          display: inline-block;
          background: var(--color-accent-light);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-weight: 800;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .benefit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .benefit-card {
          text-align: center;
          padding: 3rem 2rem;
          background: white;
          border-radius: var(--radius-lg);
          transition: transform 0.3s ease;
          box-shadow: var(--shadow-soft);
        }

        .benefit-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }

        .benefit-icon {
          color: var(--color-accent-primary);
          margin-bottom: 1.5rem;
        }

        .benefit-icon svg {
          width: 40px;
          height: 40px;
        }

        .center-btn {
          display: flex;
          justify-content: center;
          margin-top: 4rem;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
          .hero-text-area h1 {
            font-size: 2.8rem;
          }
          .hero-btns {
            justify-content: center;
          }
          .hero-image-card {
            height: 400px;
          }
          .benefit-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
