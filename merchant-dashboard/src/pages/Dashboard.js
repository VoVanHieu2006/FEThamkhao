import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { getCurrentUser } from '../services/auth';

const Dashboard = () => {
    const user = getCurrentUser();
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalCategories: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const tenantId = user.tenantId;

            // Lấy tổng số sản phẩm
            const productsRes = await api.get(`/tenants/${tenantId}/products`);
            
            // Lấy tổng số đơn hàng
            const ordersRes = await api.get(`/tenants/${tenantId}/orders`);
            
            // Lấy tổng số danh mục
            const categoriesRes = await api.get(`/tenants/${tenantId}/categories`);

            setStats({
                totalProducts: productsRes.data.length,
                totalOrders: ordersRes.data.length,
                totalCategories: categoriesRes.data.length
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p className="welcome">Chào mừng, {user?.email}! 👋</p>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                        <h3>{stats.totalProducts}</h3>
                        <p>Sản phẩm</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">🛒</div>
                    <div className="stat-info">
                        <h3>{stats.totalOrders}</h3>
                        <p>Đơn hàng</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">📁</div>
                    <div className="stat-info">
                        <h3>{stats.totalCategories}</h3>
                        <p>Danh mục</p>
                    </div>
                </div>
            </div>

            <div className="quick-actions">
                <h2>Thao tác nhanh</h2>
                <div className="action-buttons">
                    <a href="/products/add" className="action-btn">
                        ➕ Thêm sản phẩm
                    </a>
                    <a href="/categories" className="action-btn">
                        📁 Quản lý danh mục
                    </a>
                    <a href="/orders" className="action-btn">
                        📋 Xem đơn hàng
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;