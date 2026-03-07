import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../api';
import { useCart } from '../context/CartContext';
import { ChevronLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useTranslation } from 'react-i18next';
import './Shop.css';

const Category = () => {
    const { category: categoryId } = useParams();
    const [products, setProducts] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const { addToCart } = useCart();
    const { t, i18n } = useTranslation();
    const lang = i18n.language.split('-')[0];

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                // Fetch products for category
                const productData = await fetchProducts({ category: categoryId });
                setProducts(productData);

                // Fetch categories to get title and handle multilingual titles
                const categories = await fetchCategories();
                const currentCat = categories.find(c => c.id === categoryId);
                if (currentCat) {
                    setCategoryName(typeof currentCat.title === 'object' ? (currentCat.title[lang] || currentCat.title['en']) : currentCat.title);
                } else {
                    setCategoryName(categoryId.replace('-', ' '));
                }
            } catch (error) {
                console.error("Error loading category data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [categoryId, lang]);

    return (
        <div className="page-container container">
            <div className="category-header">
                <Link to="/shop" className="back-link">
                    <ChevronLeft size={18} /> {t('product.back_to_collection')}
                </Link>
                <h2 className="section-title">{categoryName}</h2>
            </div>

            {isLoading ? (
                <div className="loading-state">{t('common.loading')}</div>
            ) : products.length > 0 ? (
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <p>Coming soon! We're stocking up on adorable {categoryName}. 🌸</p>
                </div>
            )}
        </div>
    );
};

export default Category;
