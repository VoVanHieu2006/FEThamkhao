import api from './api';

// Đăng ký Merchant
export const registerMerchant = async (data) => {
    const response = await api.post('/simpleauth/merchant/register', data);
    if (response.data) {
        // Lưu thông tin vào localStorage
        localStorage.setItem('user', JSON.stringify(response.data));
        
        // LOG để debug
        console.log('Register response:', response.data);
        console.log('SessionId:', response.data.sessionId);
    }
    return response.data;
};

// Đăng nhập Merchant
export const loginMerchant = async (data) => {
    const response = await api.post('/simpleauth/merchant/login', data);
    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
        
        // LOG
        console.log('Login response:', response.data);
        console.log('SessionId:', response.data.sessionId);
    }
    return response.data;
};

// Đăng xuất
export const logout = async () => {
    await api.post('/simpleauth/logout');
    localStorage.removeItem('user');
};

// Lấy thông tin user hiện tại
export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

// Kiểm tra đã đăng nhập chưa
export const isAuthenticated = () => {
    return getCurrentUser() !== null;
};

// Kiểm tra session với backend
export const checkSession = async () => {
    try {
        const response = await api.get('/simpleauth/me');
        return response.data;
    } catch (error) {
        return null;
    }
};