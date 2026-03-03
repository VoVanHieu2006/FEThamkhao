import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { getCurrentUser } from '../services/auth';

const EditProduct = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const user = getCurrentUser();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        id: '',
        tenantId: '',
        name: '',
        description: '',
        sku: '',
        price: '',
        stock: '',
        categoryId: '',
        isActive: true
    });

    useEffect(() => {
        fetchProduct();
        fetchCategories();
    }, []);

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/tenants/${user.tenantId}/products/${id}`);
            setFormData({
                ...response.data,
                categoryId: response.data.categoryId || ''
            });
        } catch (error) {
            alert('Không tìm thấy sản phẩm!');
            navigate('/products');
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get(`/tenants/${user.tenantId}/categories`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({
            ...formData,
            [e.target.name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/tenants/${user.tenantId}/products/${id}`, {
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock),
                categoryId: formData.categoryId || null
            });
            alert('Cập nhật sản phẩm thành công!');
            navigate('/products');
        } catch (error) {
            alert('Cập nhật sản phẩm thất bại!');
        }
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="form-page">
            <h1>✏️ Sửa Sản phẩm</h1>

            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                    <label>Tên sản phẩm *</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Mô tả</label>
                    <textarea
                        name="description"
                        value={formData.description || ''}
                        onChange={handleChange}
                        rows="4"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>SKU</label>
                        <input
                            type="text"
                            name="sku"
                            value={formData.sku || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Danh mục</label>
                        <select
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                        >
                            <option value="">-- Chọn danh mục --</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Giá (VNĐ) *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            min="0"
                        />
                    </div>

                    <div className="form-group">
                        <label>Tồn kho *</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            required
                            min="0"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                        />
                        <span>Kích hoạt sản phẩm</span>
                    </label>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary">Cập nhật</button>
                    <button type="button" onClick={() => navigate('/products')} className="btn-secondary">
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditProduct;