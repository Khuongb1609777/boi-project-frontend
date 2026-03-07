import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProducts, postOrder } from '../api';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../App.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en').split('-')[0];

  const getLocalizedName = (name) => {
    if (typeof name === 'object') return name[lang] || name['en'];
    return name;
  };

  const handleCheckout = async () => {
    try {
      const orderData = {
        items: cart,
        total: cartSubtotal + 4.99 // Including shipping
      };
      const response = await postOrder(orderData);
      alert(t('cart.success', { id: response.id }));
      clearCart();
      navigate('/orders');
    } catch (error) {
      console.error("Checkout failed:", error);
      alert(t('cart.error'));
    }
  };

  if (cart.length === 0) {
    return (
      <div className="page-container container">
        <div className="empty-cart animate-fadeIn">
          <div className="empty-icon"><ShoppingBag size={80} /></div>
          <h2>{t('cart.empty_title')}</h2>
          <p>{t('cart.empty_subtitle')}</p>
          <button className="btn-primary" onClick={() => navigate('/shop')}>{t('cart.go_shopping')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container container">
      <h2 className="section-title">{t('cart.title')}</h2>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div className="cart-item-card" key={item.id}>
              <div className="item-img">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="item-details">
                <div className="item-main">
                  <h3>{getLocalizedName(item.name)}</h3>
                  <p className="item-cat">{item.category}</p>
                </div>
                <div className="item-price">{item.price}</div>
              </div>
              <div className="item-actions">
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={20} /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>{t('cart.summary_title')}</h3>
          <div className="summary-row">
            <span>{t('cart.subtotal')}</span>
            <span>${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>{t('cart.shipping')}</span>
            <span>$4.99</span>
          </div>
          <div className="summary-total">
            <span>{t('cart.total')}</span>
            <span>${(cartSubtotal + 4.99).toFixed(2)}</span>
          </div>
          <button className="btn-primary checkout-btn" onClick={handleCheckout}>
            {t('cart.checkout')} <ArrowRight size={18} />
          </button>
          <div className="payment-icons">
            <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" />
            <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/000000/paypal.png" alt="Paypal" />
          </div>
        </div>
      </div>

      <style jsx="true">{`
                .cart-layout {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: 40px;
                    margin-top: 3rem;
                }

                .cart-items {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .cart-item-card {
                    display: grid;
                    grid-template-columns: 100px 1fr auto;
                    align-items: center;
                    gap: 30px;
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-soft);
                }

                .item-img {
                    width: 100px;
                    height: 100px;
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    background: var(--color-bg-secondary);
                }

                .item-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .item-details {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .item-main h3 {
                    font-size: 1.25rem;
                    margin-bottom: 0.3rem;
                }

                .item-cat {
                    color: var(--color-text-secondary);
                    font-size: 0.9rem;
                    text-transform: capitalize;
                }

                .item-price {
                    font-weight: 800;
                    font-size: 1.15rem;
                    color: var(--color-text-primary);
                }

                .item-actions {
                    display: flex;
                    align-items: center;
                    gap: 30px;
                }

                .quantity-control {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    background: var(--color-bg-secondary);
                    padding: 0.5rem 1rem;
                    border-radius: 30px;
                }

                .remove-btn {
                    color: #FF5A5A;
                    opacity: 0.6;
                    transition: opacity 0.3s ease;
                }

                .remove-btn:hover {
                    opacity: 1;
                }

                .cart-summary {
                    background: white;
                    padding: 3rem;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-deep);
                    height: fit-content;
                }

                .cart-summary h3 {
                    margin-bottom: 2rem;
                    font-size: 1.5rem;
                }

                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1.2rem;
                    color: var(--color-text-secondary);
                    font-weight: 600;
                }

                .summary-total {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 2px dashed var(--color-bg-secondary);
                    font-size: 1.5rem;
                    font-weight: 800;
                    color: var(--color-text-primary);
                }

                .checkout-btn {
                    width: 100%;
                    margin-top: 2.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                }

                .payment-icons {
                    display: flex;
                    justify-content: center;
                    gap: 15px;
                    margin-top: 2rem;
                    opacity: 0.7;
                }

                .payment-icons img {
                    height: 30px;
                }

                .empty-cart {
                    text-align: center;
                    padding: 6rem 0;
                }

                .empty-icon {
                    color: var(--color-accent-light);
                    margin-bottom: 2rem;
                }

                .empty-cart h2 {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                }

                .empty-cart p {
                    color: var(--color-text-secondary);
                    font-size: 1.2rem;
                    margin-bottom: 3rem;
                }

                @media (max-width: 1000px) {
                    .cart-layout {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 600px) {
                    .cart-item-card {
                        grid-template-columns: 80px 1fr;
                        padding: 1rem;
                    }
                    .item-actions {
                        grid-column: span 2;
                        justify-content: space-between;
                    }
                }
            `}</style>
    </div>
  );
};

export default Cart;
