import React, { useState } from 'react';
import { PackageSearch, Search } from 'lucide-react';
import './Shop.css';

const Orders = () => {
  const [orderId, setOrderId] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setIsSearching(true);
    setError('');
    setOrderResult(null);

    try {
      const res = await fetch(`http://localhost:5001/api/orders`);
      const orders = await res.json();
      const found = orders.find(o => o.id === orderId.trim());

      if (found) {
        setOrderResult(found);
      } else {
        setError("We couldn't find an order with that ID. Please check and try again! 🥺");
      }
    } catch (err) {
      console.error("Order tracking error:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="page-container container">
      <h2 className="section-title">Track Your Order 📦</h2>

      <div className="orders-layout">
        <div className="orders-box">
          <PackageSearch size={64} className="ghost-icon" />
          <h3>Where's my cute package?</h3>
          <p>Enter your order number below to see its journey!</p>

          <form className="track-form" onSubmit={handleTrackOrder}>
            <input
              type="text"
              placeholder="e.g. BOI-123456"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <button className="btn-primary" type="submit" disabled={isSearching}>
              {isSearching ? "Searching..." : "Track Order"}
            </button>
          </form>

          {error && <p className="error-text">{error}</p>}

          {orderResult && (
            <div className="order-result-card animate-fadeIn">
              <div className="order-header">
                <h4>Order {orderResult.id}</h4>
                <span className="status-badge">{orderResult.status}</span>
              </div>
              <div className="order-body">
                <p><strong>Date:</strong> {new Date(orderResult.date).toLocaleDateString()}</p>
                <p><strong>Total:</strong> ${orderResult.total.toFixed(2)}</p>
                <div className="order-items-mini">
                  {orderResult.items.map(item => (
                    <div key={item.id} className="mini-item">
                      <span>{item.name} x {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="help-text">
            <p>Can't find your order number? Check the confirmation email we sent you, or <a href="/contact">contact us</a> for help.</p>
          </div>
        </div>
      </div>

      <style jsx="true">{`
                .orders-layout {
                    max-width: 600px;
                    margin: 0 auto;
                }

                .orders-box {
                    background: white;
                    padding: 4rem 3rem;
                    border-radius: var(--radius-lg);
                    text-align: center;
                    box-shadow: var(--shadow-deep);
                }

                .ghost-icon {
                    color: var(--color-accent-light);
                    margin-bottom: 1.5rem;
                }

                .orders-box h3 {
                    font-size: 1.8rem;
                    color: var(--color-text-primary);
                    margin-bottom: 0.5rem;
                }

                .orders-box p {
                    color: var(--color-text-secondary);
                    font-size: 1.1rem;
                    margin-bottom: 2rem;
                }

                .track-form {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 1.5rem;
                }

                .track-form input {
                    flex: 1;
                    padding: 1rem 1.5rem;
                    border: 2px solid var(--color-bg-secondary);
                    border-radius: var(--radius-lg);
                    font-family: inherit;
                    font-size: 1.1rem;
                    background: #fafafa;
                    transition: border-color 0.3s ease;
                }

                .track-form input:focus {
                    outline: none;
                    background: white;
                    border-color: var(--color-accent-primary);
                }

                .error-text {
                    color: #FF5A5A;
                    margin-bottom: 2rem;
                    font-weight: 600;
                }

                .order-result-card {
                    margin: 2rem 0;
                    padding: 2rem;
                    background: var(--color-bg-tertiary);
                    border-radius: var(--radius-md);
                    text-align: left;
                    border: 2px solid white;
                }

                .order-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px dashed var(--color-accent-light);
                }

                .status-badge {
                    background: var(--color-accent-primary);
                    color: white;
                    padding: 0.3rem 0.8rem;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 800;
                }

                .order-items-mini {
                    margin-top: 1rem;
                    font-size: 0.9rem;
                    color: var(--color-text-secondary);
                }

                .mini-item {
                    margin-bottom: 0.3rem;
                }

                .help-text {
                    padding-top: 2rem;
                    border-top: 2px dashed var(--color-bg-secondary);
                }
                
                .help-text p {
                    font-size: 0.95rem;
                    margin-bottom: 0;
                }

                .help-text a {
                    color: var(--color-accent-primary);
                    text-decoration: underline;
                }

                @media (max-width: 600px) {
                    .track-form {
                        flex-direction: column;
                    }
                    .orders-box {
                        padding: 2rem;
                    }
                }
            `}</style>
    </div>
  );
};

export default Orders;
