import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchCategories, fetchProducts } from '../api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { useTranslation } from 'react-i18next';
import './Shop.css';

const Shop = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search')?.toLowerCase();
    const [categories, setCategories] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { addToCart } = useCart();
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
                setCategories(data);
            } catch (error) {
                console.error("Error loading categories:", error);
            }
        };
        loadCategories();
    }, []);

    useEffect(() => {
        const loadSearchResults = async () => {
            if (searchQuery) {
                setIsLoading(true);
                try {
                    const data = await fetchProducts({ search: searchQuery });
                    setSearchResults(data);
                } catch (error) {
                    console.error("Error searching products:", error);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setIsLoading(false);
            }
        };
        loadSearchResults();
    }, [searchQuery]);

    if (searchQuery) {
        return (
            <div className="page-container container">
                <div className="search-header">
                    <h2 className="section-title">{t('shop.search_results')}</h2>
                    <p className="shop-subtitle">{t('shop.showing_results', { query: searchQuery })}</p>
                    <Link to="/shop" className="btn-outline" style={{ display: 'inline-block', margin: '0 auto' }}>{t('shop.clear_search')}</Link>
                </div>

                {isLoading ? (
                    <div className="loading-state">{t('common.loading')}</div>
                ) : searchResults.length > 0 ? (
                    <div className="products-grid">
                        {searchResults.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>{t('shop.no_results', { query: searchQuery })}</p>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="page-container container">
            <h2 className="section-title">{t('shop.title')}</h2>
            <p className="shop-subtitle">{t('shop.subtitle')} <span className="heart-icon">💖</span></p>

            <div className="category-grid">
                {categories.map((cat) => (
                    <Link
                        to={`/shop/${cat.id}`}
                        key={cat.id}
                        className="category-bubble"
                        style={{
                            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${cat.img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="category-content">
                            <h3>{typeof cat.title === 'object' ? (cat.title[lang] || cat.title['en']) : cat.title}</h3>
                            <p className="explore-text">{t('common.explore')} &rarr;</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Shop;
