import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import api from '../services/api';

const Home = ({ store }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const [productsRes, categoriesRes] = await Promise.all([
                api.get(`/tenants/${store.id}/products`),
                api.get(`/tenants/${store.id}/categories`)
            ]);
            
            setProducts(productsRes.data.filter(p => p.isActive));
            setCategories(categoriesRes.data.filter(c => c.isActive));
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    }, [store.id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const filteredProducts = selectedCategory === 'all' 
        ? products 
        : products.filter(p => p.categoryId === selectedCategory);

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="storefront">
            <Header store={store} />
            
            <main className="container">
                <section className="hero">
                    <h2>Chào mừng đến với {store.storeName}! 👋</h2>
                    <p>Khám phá các sản phẩm tuyệt vời của chúng tôi</p>
                </section>

                {categories.length > 0 && (
                    <div className="category-filter">
                        <button 
                            className={selectedCategory === 'all' ? 'active' : ''}
                            onClick={() => setSelectedCategory('all')}
                        >
                            Tất cả
                        </button>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={selectedCategory === cat.id ? 'active' : ''}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                )}

                {filteredProducts.length === 0 ? (
                    <div className="empty-products">
                        <p>Chưa có sản phẩm nào</p>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                subdomain={store.subdomain}
                            />
                        ))}
                    </div>
                )}
            </main>

            <footer className="storefront-footer">
                <p>&copy; 2024 {store.storeName}. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Home;