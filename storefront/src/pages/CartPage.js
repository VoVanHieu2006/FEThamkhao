import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { getCart, updateCartItem, removeFromCart, getCartTotal } from '../services/cart';

const CartPage = ({ store }) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    useEffect(() => {
        setCart(getCart());
    }, []);

    const handleUpdateQuantity = (productId, newQuantity) => {
        const updatedCart = updateCartItem(productId, newQuantity);
        setCart(updatedCart);
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const handleRemove = (productId) => {
        const updatedCart = removeFromCart(productId);
        setCart(updatedCart);
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const total = getCartTotal();

    if (cart.length === 0) {
        return (
            <div className="storefront">
                <Header store={store} />
                <div className="container">
                    <div className="empty-cart">
                        <h2>Giỏ hàng trống</h2>
                        <Link to={`/${store.subdomain}`} className="btn-primary">
                            Tiếp tục mua sắm
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="storefront">
            <Header store={store} />
            <div className="container">
                <h2>🛒 Giỏ hàng của bạn</h2>

                <div className="cart-page">
                    <div className="cart-items">
                        {cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src="https://via.placeholder.com/100" alt={item.name} />
                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p className="price">{item.price.toLocaleString('vi-VN')} đ</p>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="quantity-control">
                                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                                            +
                                        </button>
                                    </div>
                                    <p className="subtotal">
                                        {(item.price * item.quantity).toLocaleString('vi-VN')} đ
                                    </p>
                                    <button 
                                        onClick={() => handleRemove(item.id)} 
                                        className="btn-remove"
                                    >
                                        Xóa
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Tổng đơn hàng</h3>
                        <div className="summary-row">
                            <span>Tạm tính:</span>
                            <span>{total.toLocaleString('vi-VN')} đ</span>
                        </div>
                        <div className="summary-row total">
                            <span>Tổng cộng:</span>
                            <span>{total.toLocaleString('vi-VN')} đ</span>
                        </div>
                        <button 
                            onClick={() => navigate(`/${store.subdomain}/checkout`)}
                            className="btn-checkout"
                        >
                            Thanh toán
                        </button>
                        <Link to={`/${store.subdomain}`} className="btn-continue">
                            Tiếp tục mua sắm
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;