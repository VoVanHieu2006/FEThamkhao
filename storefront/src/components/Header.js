import React from 'react';
import { Link } from 'react-router-dom';
import { getCartCount } from '../services/cart';

const Header = ({ store }) => {
    const [cartCount, setCartCount] = React.useState(0);

    React.useEffect(() => {
        updateCartCount();
        
        // Lắng nghe sự kiện thay đổi giỏ hàng
        window.addEventListener('cartUpdated', updateCartCount);
        return () => window.removeEventListener('cartUpdated', updateCartCount);
    }, []);

    const updateCartCount = () => {
        setCartCount(getCartCount());
    };

    return (
        <header className="storefront-header">
            <div className="container">
                <Link to={`/${store.subdomain}`} className="store-logo">
                    <h1>🏪 {store.storeName}</h1>
                </Link>
                <nav>
                    <Link to={`/${store.subdomain}`}>Trang chủ</Link>
                    <Link to={`/${store.subdomain}/cart`} className="cart-link">
                        🛒 Giỏ hàng ({cartCount})
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;