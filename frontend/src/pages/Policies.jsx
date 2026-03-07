import React from 'react';

const Policies = () => {
    return (
        <div className="page-container container">
            <h2 className="section-title">Store Policies</h2>

            <div className="policies-layout">
                <section className="policy-block">
                    <h3>Shopping & Payments 💳</h3>
                    <p>We accept all major credit cards, PayPal, and Apple Pay. All transactions are secure and encrypted. Prices are listed and processed in USD.</p>
                </section>

                <section className="policy-block">
                    <h3>Shipping Information 📦</h3>
                    <p>Every cute package is prepared with love! Processing takes 1-3 business days.</p>
                    <ul>
                        <li><strong>Standard Shipping:</strong> 5-7 business days ($4.99)</li>
                        <li><strong>Express Shipping:</strong> 2-3 business days ($12.99)</li>
                        <li><strong>Free Shipping:</strong> On all orders over $50!</li>
                    </ul>
                </section>

                <section className="policy-block">
                    <h3>Returns & Exchanges 🎀</h3>
                    <p>If your items don't make you smile, we're here to help!</p>
                    <p>We accept returns of unused, unopened items in their original packaging within 30 days of delivery. For hygiene reasons, earrings and cosmetics cannot be returned unless defective.</p>
                </section>

                <section className="policy-block">
                    <h3>Lost or Damaged Items 🥺</h3>
                    <p>Oh no! If your package arrives damaged or gets lost on its way to you, please contact us immediately at hello@boishop.com with photos of the damage, and we will arrange a replacement or refund.</p>
                </section>
            </div>

            <style jsx="true">{`
        .policies-layout {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          padding: 4rem;
          border-radius: var(--radius-lg);
          box-shadow: 0 10px 40px rgba(253, 198, 208, 0.15);
        }

        .policy-block {
          margin-bottom: 3rem;
        }

        .policy-block:last-child {
          margin-bottom: 0;
        }

        .policy-block h3 {
          color: var(--color-accent-primary);
          font-size: 1.5rem;
          margin-bottom: 1rem;
          border-bottom: 2px dashed var(--border-light);
          padding-bottom: 0.5rem;
        }

        .policy-block p {
          color: var(--color-text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .policy-block ul {
          list-style-type: none;
          padding-left: 1rem;
        }

        .policy-block li {
          color: var(--color-text-secondary);
          margin-bottom: 0.8rem;
          position: relative;
          line-height: 1.6;
        }

        .policy-block li::before {
          content: '🌸';
          position: absolute;
          left: -1.5rem;
          top: 0;
        }
        
        @media (max-width: 768px) {
          .policies-layout {
            padding: 2rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Policies;
