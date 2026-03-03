import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';

const OrderSuccess = ({ store }) => {
    const { orderId } = useParams();

    return (
        <div className="storefront">
            <Header store={store} />
            <div className="container">
                <div className="order-success">
                    <div className="success-icon">✓</div>
                    <h1>Đặt hàng thành công!</h1>
                    <p>Cảm ơn bạn đã đặt hàng tại {store.storeName}</p>
                    
                    <div className="order-info">
                        <p>Mã đơn hàng: <strong>#{orderId.substring(0, 8)}</strong></p>
                        <p>Chúng tôi sẽ liên hệ với bạn sớm để xác nhận đơn hàng.</p>
                    </div>

                    <div className="success-actions">
                        <Link to={`/${store.subdomain}`} className="btn-primary">
                            Tiếp tục mua sắm
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;