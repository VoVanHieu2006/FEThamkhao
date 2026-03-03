import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { getCurrentUser } from '../services/auth';

const Orders = () => {
    const user = getCurrentUser();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get(`/tenants/${user.tenantId}/orders`);
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await api.put(`/tenants/${user.tenantId}/orders/${orderId}/status`, 
                JSON.stringify(newStatus),
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
            alert('Cập nhật trạng thái thành công!');
            fetchOrders();
        } catch (error) {
            alert('Cập nhật thất bại!');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            'Pending': 'badge-warning',
            'Processing': 'badge-info',
            'Completed': 'badge-success',
            'Cancelled': 'badge-danger'
        };
        return badges[status] || 'badge-secondary';
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="orders-page">
            <div className="page-header">
                <h1>🛒 Quản lý Đơn hàng</h1>
            </div>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <p>Chưa có đơn hàng nào</p>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div>
                                    <h3>Đơn hàng #{order.id.substring(0, 8)}</h3>
                                    <p className="order-date">
                                        {new Date(order.createdAt).toLocaleString('vi-VN')}
                                    </p>
                                </div>
                                <div>
                                    <span className={`badge ${getStatusBadge(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>

                            <div className="order-body">
                                <div className="order-info">
                                    <p><strong>Khách hàng:</strong> {order.customer?.email || 'N/A'}</p>
                                    <p><strong>Địa chỉ:</strong> {order.address || 'N/A'}</p>
                                    <p><strong>Phương thức thanh toán:</strong> {order.paymentMethod}</p>
                                    <p><strong>Trạng thái thanh toán:</strong> {order.paymentStatus}</p>
                                </div>

                                <div className="order-items">
                                    <h4>Sản phẩm:</h4>
                                    {order.orderItems && order.orderItems.length > 0 ? (
                                        <ul>
                                            {order.orderItems.map(item => (
                                                <li key={item.id}>
                                                    {item.product?.name || 'Sản phẩm'} x {item.quantity} = {(item.unitPrice * item.quantity).toLocaleString('vi-VN')} đ
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p>Không có sản phẩm</p>
                                    )}
                                </div>

                                <div className="order-total">
                                    <h3>Tổng tiền: {order.totalAmount.toLocaleString('vi-VN')} đ</h3>
                                </div>
                            </div>

                            <div className="order-actions">
                                <label>Cập nhật trạng thái: </label>
                                <select
                                    value={order.status}
                                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;