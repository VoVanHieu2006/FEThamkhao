import React from 'react';
import { Link } from 'react-router-dom';
import { addToCart } from '../services/cart';

const ProductCard = ({ product, subdomain }) => {
    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product, 1);
        alert('Đã thêm vào giỏ hàng!');
        
        // Dispatch event để cập nhật cart count
        window.dispatchEvent(new Event('cartUpdated'));
    };

    return (
        <div className="product-card">
            <Link to={`/${subdomain}/product/${product.id}`}>
                <div className="product-image">
                    <img src="https://via.placeholder.com/300" alt={product.name} />
                </div>
                <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-price">{product.price.toLocaleString('vi-VN')} đ</p>
                    {product.stock > 0 ? (
                        <span className="in-stock">Còn hàng</span>
                    ) : (
                        <span className="out-of-stock">Hết hàng</span>
                    )}
                </div>
            </Link>
            <button 
                onClick={handleAddToCart} 
                className="btn-add-cart"
                disabled={product.stock === 0}
            >
                Thêm vào giỏ
            </button>
        </div>
    );
};

export default ProductCard;