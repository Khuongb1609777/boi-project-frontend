import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0]; // Handle cases like 'en-US'

    const localizedName = typeof product.name === 'object' ? (product.name[lang] || product.name['en']) : product.name;

    return (
        <div className="cute-product-card">
            <Link to={`/product/${product.id}`} className="product-link-wrapper">
                <div className="product-img-box">
                    <img
                        src={product.img}
                        alt={localizedName}
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800&auto=format&fit=crop';
                            e.target.onerror = null;
                        }}
                    />
                </div>
                <div className="product-info">
                    <h4>{localizedName}</h4>
                    <p className="price">{product.price}</p>
                </div>
            </Link>
            <div className="product-actions" style={{ padding: '0 1.5rem 1.5rem' }}>
                <button
                    className="btn-primary"
                    onClick={() => addToCart(product)}
                >
                    {t('common.add_to_cart')}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
