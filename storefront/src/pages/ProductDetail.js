import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import api from '../services/api';
import { addToCart } from '../services/cart';

const ProductDetail = ({ store }) => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchProduct = useCallback(async () => {
        try {
            const response = await api.get(`/tenants/${store.id}/products/${productId}`);
            setProduct(response.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    }, [store.id, productId]);

    useEffect(() => {
        fetchProduct();
    }, [fetchProduct]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        window.dispatchEvent(new Event('cartUpdated'));
        navigate(`/${store.subdomain}/cart`);
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    if (!product) {
        return (
            <div className="storefront">
                <Header store={store} />
                <div className="container">
                    <p>Không tìm thấy sản phẩm</p>
                </div>
            </div>
        );
    }

    return (
        <div className="storefront">
            <Header store={store} />
            <div className="container">
                <div className="product-detail">
                    <div className="product-images">
                        <img src="https://via.placeholder.com/500" alt={product.name} />
                    </div>

                    <div className="product-info-detail">
                        <h1>{product.name}</h1>
                        
                        {product.category && (
                            <p className="product-category">📁 {product.category.name}</p>
                        )}

                        <div className="product-price-large">
                            {product.price.toLocaleString('vi-VN')} đ
                        </div>

                        {product.sku && (
                            <p className="product-sku">SKU: {product.sku}</p>
                        )}

                        <div className="product-stock">
                            {product.stock > 0 ? (
                                <span className="in-stock">✓ Còn {product.stock} sản phẩm</span>
                            ) : (
                                <span className="out-of-stock">✗ Hết hàng</span>
                            )}
                        </div>

                        {product.description && (
                            <div className="product-description">
                                <h3>Mô tả sản phẩm</h3>
                                <p>{product.description}</p>
                            </div>
                        )}

                        {product.stock > 0 && (
                            <div className="product-actions">
                                <div className="quantity-selector">
                                    <label>Số lượng:</label>
                                    <div className="quantity-control">
                                        <button 
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            disabled={quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <input 
                                            type="number" 
                                            value={quantity} 
                                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            min="1"
                                            max={product.stock}
                                        />
                                        <button 
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            disabled={quantity >= product.stock}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="action-buttons">
                                    <button onClick={handleAddToCart} className="btn-add-cart">
                                        Thêm vào giỏ hàng
                                    </button>
                                    <button onClick={handleBuyNow} className="btn-buy-now">
                                        Mua ngay
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;