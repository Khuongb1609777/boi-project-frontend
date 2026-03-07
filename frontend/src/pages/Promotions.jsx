import React from 'react';
import { Gift, Percent, Star } from 'lucide-react';

const Promotions = () => {
    return (
        <div className="page-container container">
            <h2 className="section-title">Special Offers ✨</h2>
            <p className="shop-subtitle">Because you deserve a little extra sweetness!</p>

            <div className="promos-layout">
                <div className="promo-banner primary-promo">
                    <div className="promo-content">
                        <span className="promo-tag">Limited Time!</span>
                        <h3>Buy 2 Get 1 Free on all Hair Accessories</h3>
                        <p>Stock up on our adorable claw clips and scrunchies.</p>
                        <button className="btn-primary" style={{ marginTop: '1.5rem' }}>Shop Hair Accessories</button>
                    </div>
                    <div className="promo-icon-bg">
                        <Gift size={120} />
                    </div>
                </div>

                <div className="promo-grid">
                    <div className="promo-card secondary">
                        <Percent size={40} className="promo-icon" />
                        <h4>15% Off Your First Order</h4>
                        <p>Use code <strong>CUTE15</strong> at checkout</p>
                    </div>

                    <div className="promo-card tertiary">
                        <Star size={40} className="promo-icon" />
                        <h4>Free Shipping</h4>
                        <p>On all domestic orders over $50!</p>
                    </div>
                </div>
            </div>

            <style jsx="true">{`
        .promos-layout {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .promo-banner {
          background: linear-gradient(135deg, var(--color-accent-light) 0%, var(--color-accent-primary) 100%);
          border-radius: var(--radius-lg);
          padding: 4rem;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(252, 160, 173, 0.4);
        }

        .promo-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .promo-tag {
          display: inline-block;
          background: white;
          color: var(--color-accent-sale);
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-weight: 800;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
        }

        .promo-banner h3 {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .promo-banner p {
          font-size: 1.2rem;
          opacity: 0.9;
        }

        .promo-banner .btn-primary {
          background: white;
          color: var(--color-accent-primary);
        }
        
        .promo-banner .btn-primary:hover {
          background: var(--color-bg-primary);
        }

        .promo-icon-bg {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%) rotate(-15deg);
          opacity: 0.2;
          z-index: 1;
        }

        .promo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .promo-card {
          padding: 3rem 2rem;
          border-radius: var(--radius-lg);
          text-align: center;
          background: white;
          box-shadow: 0 5px 20px rgba(0,0,0,0.04);
          transition: transform 0.3s ease;
        }

        .promo-card:hover {
          transform: translateY(-5px);
        }

        .promo-card.secondary {
          border: 2px solid var(--color-accent-light);
        }
        
        .promo-card.tertiary {
          border: 2px solid var(--color-gold);
        }

        .promo-icon {
          color: var(--color-accent-primary);
          margin-bottom: 1rem;
        }
        
        .promo-card.tertiary .promo-icon {
          color: var(--color-gold);
        }

        .promo-card h4 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        
        .promo-card p {
          color: var(--color-text-secondary);
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .promo-banner {
            padding: 3rem 2rem;
            text-align: center;
          }
          .promo-icon-bg {
            display: none;
          }
          .promo-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
};

export default Promotions;
