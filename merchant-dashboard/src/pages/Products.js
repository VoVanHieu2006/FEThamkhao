import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { getCurrentUser } from '../services/auth';

const Products = () => {
    const user = getCurrentUser();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get(`/tenants/${user.tenantId}/products`);
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
            return;
        }

        try {
            await api.delete(`/tenants/${user.tenantId}/products/${id}`);
            alert('Xóa thành công!');
            fetchProducts();
        } catch (error) {
            alert('Xóa thất bại!');
        }
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="products-page">
            <div className="page-header">
                <h1>📦 Quản lý Sản phẩm</h1>
                <Link to="/products/add" className="btn-primary">➕ Thêm sản phẩm</Link>
            </div>

            {products.length === 0 ? (
                <div className="empty-state">
                    <p>Chưa có sản phẩm nào</p>
                    <Link to="/products/add" className="btn-primary">Thêm sản phẩm đầu tiên</Link>
                </div>
            ) : (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Tên sản phẩm</th>
                            <th>SKU</th>
                            <th>Giá</th>
                            <th>Tồn kho</th>
                            <th>Trạng thái</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.sku || '-'}</td>
                                <td>{product.price.toLocaleString('vi-VN')} đ</td>
                                <td>{product.stock}</td>
                                <td>
                                    <span className={`badge ${product.isActive ? 'badge-success' : 'badge-danger'}`}>
                                        {product.isActive ? 'Hoạt động' : 'Không hoạt động'}
                                    </span>
                                </td>
                                <td>
                                    <Link to={`/products/edit/${product.id}`} className="btn-edit">Sửa</Link>
                                    <button onClick={() => handleDelete(product.id)} className="btn-delete">Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Products;