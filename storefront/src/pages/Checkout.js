import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import api from '../services/api';
import { getCart, getCartTotal, clearCart } from '../services/cart';

const Checkout = ({ store }) => {
    const navigate = useNavigate();
    const cart = getCart();
    const total = getCartTotal();

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        address: '',
        notes: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Tạo order
            const orderData = {
                tenantId: store.id,
                address: `${formData.customerName}\n${formData.customerPhone}\n${formData.address}`,
                status: 'Pending',
                paymentMethod: 'COD',
                paymentStatus: 'Pending',
                totalAmount: total,
                orderItems: cart.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    unitPrice: item.price
                }))
            };

            console.log('Creating order:', orderData);

            const response = await api.post(`/tenants/${store.id}/orders`, orderData);
            
            console.log('Order created:', response.data);

            // Xóa giỏ hàng
            clearCart();
            window.dispatchEvent(new Event('cartUpdated'));

            // Chuyển đến trang thành công
            navigate(`/${store.subdomain}/order-success/${response.data.id}`);
        } catch (error) {
            console.error('Error creating order:', error);
            alert('Đặt hàng thất bại! Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        navigate(`/${store.subdomain}/cart`);
        return null;
    }

    return (
        <div className="storefront">
            <Header store={store} />
            <div className="container">
                <h2>💳 Thanh toán</h2>

                <div className="checkout-page">
                    <div className="checkout-form">
                        <h3>Thông tin giao hàng</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Họ tên *</label>
                                <input
                                    type="text"
                                    name="customerName"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                    required
                                    placeholder="Nguyễn Văn A"
                                />
                            </div>

                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="customerEmail"
                                    value={formData.customerEmail}
                                    onChange={handleChange}
                                    required
                                    placeholder="example@gmail.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>Số điện thoại *</label>
                                <input
                                    type="tel"
                                    name="customerPhone"
                                    value={formData.customerPhone}
                                    onChange={handleChange}
                                    required
                                    placeholder="0901234567"
                                />
                            </div>

                            <div className="form-group">
                                <label>Địa chỉ giao hàng *</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    rows="3"
                                    placeholder="Số nhà, đường, phường, quận, thành phố"
                                />
                            </div>

                            <div className="form-group">
                                <label>Ghi chú</label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows="2"
                                    placeholder="Ghi chú thêm về đơn hàng (tùy chọn)"
                                />
                            </div>

                            <button 
                                type="submit" 
                                className="btn-submit-order"
                                disabled={loading}
                            >
                                {loading ? 'Đang xử lý...' : 'Đặt hàng'}
                            </button>
                        </form>
                    </div>

                    <div className="order-summary">
                        <h3>Đơn hàng của bạn</h3>
                        
                        <div className="summary-items">
                            {cart.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>{(item.price * item.quantity).toLocaleString('vi-VN')} đ</span>
                                </div>
                            ))}
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row">
                            <span>Tạm tính:</span>
                            <span>{total.toLocaleString('vi-VN')} đ</span>
                        </div>

                        <div className="summary-row">
                            <span>Phí vận chuyển:</span>
                            <span>Miễn phí</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row total">
                            <span>Tổng cộng:</span>
                            <span>{total.toLocaleString('vi-VN')} đ</span>
                        </div>

                        <div className="payment-method">
                            <p>💵 Thanh toán khi nhận hàng (COD)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;