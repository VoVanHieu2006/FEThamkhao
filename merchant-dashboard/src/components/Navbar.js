import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/auth';

const Navbar = () => {
    const navigate = useNavigate();
    const user = getCurrentUser();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h2>🏪 {user?.subdomain || 'My Store'}</h2>
            </div>
            <ul className="navbar-menu">
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/products">Sản phẩm</Link></li>
                <li><Link to="/categories">Danh mục</Link></li>
                <li><Link to="/orders">Đơn hàng</Link></li>
            </ul>
            <div className="navbar-user">
                <span>{user?.email}</span>
                <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
            </div>
        </nav>
    );
};

export default Navbar;