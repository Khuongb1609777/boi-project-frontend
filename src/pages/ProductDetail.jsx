import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../api';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShoppingBag, Star, Share2, Heart } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { addToCart } = useCart();
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];

    useEffect(() => {
        const loadProduct = async () => {
            setIsLoading(true);
            const data = await fetchProductById(id);
            setProduct(data);
            setIsLoading(false);
        };
        loadProduct();
    }, [id]);

    if (isLoading) return <div className="loading-state">{t('common.loading')}</div>;
    if (!product) return <div className="empty-state">Product not found 🥺</div>;

    const localizedName = typeof product.name === 'object' ? (product.name[lang] || product.name['en']) : product.name;
    const localizedDesc = typeof product.description === 'object' ? (product.description[lang] || product.description['en']) : product.description;

    return (
        <div className="page-container container">
            <button className="back-link" onClick={() => navigate(-1)} style={{ border: 'none', background: 'none' }}>
                <ArrowLeft size={20} /> {t('product.back_to_collection')}
            </button>

            <div className="product-detail-layout animate-fadeIn">
                <div className="product-gallery">
                    <div className="main-image-card">
                        <img
                            src={product.img}
                            alt={localizedName}
                            onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800&auto=format&fit=crop';
                                e.target.onerror = null;
                            }}
                        />
                    </div>
                </div>

                <div className="product-summary">
                    <span className="detail-category">{product.category.replace('-', ' ')}</span>
                    <h1 className="detail-title">{localizedName}</h1>
                    <p className="detail-price">{product.price}</p>

                    <div className="detail-rating">
                        <Star className="star-filled" size={18} />
                        <Star className="star-filled" size={18} />
                        <Star className="star-filled" size={18} />
                        <Star className="star-filled" size={18} />
                        <Star size={18} />
                        <span>(12 {t('product.reviews')})</span>
                    </div>

                    <p className="detail-description">{localizedDesc}</p>

                    <div className="detail-actions">
                        <button className="btn-primary add-to-cart-large" onClick={() => addToCart(product)}>
                            <ShoppingBag size={20} /> {t('common.add_to_cart')}
                        </button>
                        <button className="wishlist-btn" title={t('product.wishlist')}><Heart size={24} /></button>
                        <button className="share-btn" title={t('product.share')}><Share2 size={24} /></button>
                    </div>

                    <div className="detail-meta">
                        <div className="meta-item">
                            <strong>Pack:</strong> {t('product.pack_info')}
                        </div>
                        <div className="meta-item">
                            <strong>Shipping:</strong> {t('product.shipping_info')}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx="true">{`
                .product-detail-layout {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 60px;
                    margin-top: 2rem;
                }

                .main-image-card {
                    background: white;
                    border-radius: 40px;
                    overflow: hidden;
                    box-shadow: var(--shadow-deep);
                    height: 550px;
                }

                .main-image-card img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .detail-category {
                    text-transform: uppercase;
                    font-size: 0.85rem;
                    font-weight: 800;
                    color: var(--color-accent-primary);
                    letter-spacing: 1px;
                }

                .detail-title {
                    font-size: 3rem;
                    margin: 1rem 0;
                    line-height: 1.1;
                }

                .detail-price {
                    font-size: 2rem;
                    font-weight: 800;
                    color: var(--color-accent-sale);
                    margin-bottom: 1.5rem;
                }

                .detail-rating {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    margin-bottom: 2rem;
                    color: var(--color-text-secondary);
                }

                .star-filled {
                    color: #FFD700;
                    fill: #FFD700;
                }

                .detail-description {
                    font-size: 1.1rem;
                    line-height: 1.8;
                    color: var(--color-text-secondary);
                    margin-bottom: 2.5rem;
                }

                .detail-actions {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 3rem;
                }

                .add-to-cart-large {
                    flex-grow: 1;
                    justify-content: center;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 1.2rem;
                }

                .wishlist-btn, .share-btn {
                    width: 60px;
                    height: 60px;
                    border-radius: 20px;
                    background: var(--color-bg-secondary);
                    color: var(--color-text-secondary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }

                .wishlist-btn:hover, .share-btn:hover {
                    background: var(--color-bg-tertiary);
                    color: var(--color-accent-primary);
                    transform: translateY(-3px);
                }

                .detail-meta {
                    border-top: 2px solid var(--color-bg-secondary);
                    padding-top: 2rem;
                }

                .meta-item {
                    margin-bottom: 1rem;
                    color: var(--color-text-secondary);
                }

                @media (max-width: 900px) {
                    .product-detail-layout {
                        grid-template-columns: 1fr;
                        gap: 40px;
                    }
                    .main-image-card {
                        height: 400px;
                    }
                    .detail-title {
                        font-size: 2.2rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default ProductDetail;
