import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { getCurrentUser } from '../services/auth';

const Categories = () => {
    const user = getCurrentUser();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        isActive: true
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get(`/tenants/${user.tenantId}/categories`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            alert('Lỗi khi tải danh mục!');
        } finally {
            setLoading(false);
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

        // LOG để debug
        console.log('Submitting:', formData);
        console.log('TenantId:', user.tenantId);

        try {
            if (editingId) {
                // Update
                const updateData = {
                    id: editingId,
                    tenantId: user.tenantId,
                    name: formData.name,
                    description: formData.description || '',
                    isActive: formData.isActive
                };
                
                console.log('Updating:', updateData);
                
                await api.put(`/tenants/${user.tenantId}/categories/${editingId}`, updateData);
                alert('Cập nhật danh mục thành công!');
            } else {
                // Create
                const createData = {
                    name: formData.name,
                    description: formData.description || '',
                    isActive: formData.isActive
                };
                
                console.log('Creating:', createData);
                
                const response = await api.post(`/tenants/${user.tenantId}/categories`, createData);
                console.log('Response:', response.data);
                alert('Thêm danh mục thành công!');
            }
            
            setFormData({ name: '', description: '', isActive: true });
            setShowForm(false);
            setEditingId(null);
            fetchCategories();
        } catch (error) {
            console.error('Error:', error);
            console.error('Error response:', error.response?.data);
            alert(`Thao tác thất bại: ${error.response?.data?.message || error.message}`);
        }
    };

    const handleEdit = (category) => {
        setFormData({
            name: category.name,
            description: category.description || '',
            isActive: category.isActive
        });
        setEditingId(category.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa danh mục này?')) {
            return;
        }

        try {
            await api.delete(`/tenants/${user.tenantId}/categories/${id}`);
            alert('Xóa thành công!');
            fetchCategories();
        } catch (error) {
            console.error('Error deleting:', error);
            alert(`Xóa thất bại! ${error.response?.data?.message || error.message}`);
        }
    };

    const handleCancel = () => {
        setFormData({ name: '', description: '', isActive: true });
        setShowForm(false);
        setEditingId(null);
    };

    if (loading) {
        return <div className="loading">Đang tải...</div>;
    }

    return (
        <div className="categories-page">
            <div className="page-header">
                <h1>📁 Quản lý Danh mục</h1>
                {!showForm && (
                    <button onClick={() => setShowForm(true)} className="btn-primary">
                        ➕ Thêm danh mục
                    </button>
                )}
            </div>

            {showForm && (
                <div className="form-container">
                    <h2>{editingId ? 'S��a danh mục' : 'Thêm danh mục mới'}</h2>
                    <form onSubmit={handleSubmit} className="category-form">
                        <div className="form-group">
                            <label>Tên danh mục *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Ví dụ: Điện thoại"
                            />
                        </div>

                        <div className="form-group">
                            <label>Mô tả</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Mô tả về danh mục..."
                            />
                        </div>

                        <div className="form-group">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="isActive"
                                    checked={formData.isActive}
                                    onChange={handleChange}
                                />
                                <span>Kích hoạt danh mục</span>
                            </label>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-primary">
                                {editingId ? 'Cập nhật' : 'Thêm'}
                            </button>
                            <button type="button" onClick={handleCancel} className="btn-secondary">
                                Hủy
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {categories.length === 0 ? (
                <div className="empty-state">
                    <p>Chưa có danh mục nào</p>
                </div>
            ) : (
                <div className="categories-grid">
                    {categories.map(category => (
                        <div key={category.id} className="category-card">
                            <div className="category-header">
                                <h3>{category.name}</h3>
                                <span className={`badge ${category.isActive ? 'badge-success' : 'badge-danger'}`}>
                                    {category.isActive ? 'Hoạt động' : 'Không hoạt động'}
                                </span>
                            </div>
                            <p className="category-description">
                                {category.description || 'Không có mô tả'}
                            </p>
                            <div className="category-actions">
                                <button onClick={() => handleEdit(category)} className="btn-edit">
                                    Sửa
                                </button>
                                <button onClick={() => handleDelete(category.id)} className="btn-delete">
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Categories;