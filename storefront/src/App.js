import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import api from './services/api';
import './App.css';

function StoreRouter() {
  const { subdomain } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStore = useCallback(async () => {
    try {
      const response = await api.get(`/tenants/subdomain/${subdomain}`);
      setStore(response.data);
    } catch (error) {
      console.error('Store not found:', error);
    } finally {
      setLoading(false);
    }
  }, [subdomain]);

  useEffect(() => {
    fetchStore();
  }, [fetchStore]);

  if (loading) {
    return <div className="loading">Đang tải cửa hàng...</div>;
  }

  if (!store) {
    return (
      <div className="error-page">
        <h1>404</h1>
        <p>Cửa hàng không tồn tại!</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Home store={store} />} />
      <Route path="/product/:productId" element={<ProductDetail store={store} />} />
      <Route path="/cart" element={<CartPage store={store} />} />
      <Route path="/checkout" element={<Checkout store={store} />} />
      <Route path="/order-success/:orderId" element={<OrderSuccess store={store} />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/:subdomain/*" element={<StoreRouter />} />
        <Route path="/" element={
          <div className="welcome-page">
            <h1>🏪 Shopify Clone</h1>
            <p>Vui lòng truy cập: <strong>localhost:3001/[tên-cửa-hàng]</strong></p>
            <p>Ví dụ: <a href="/mystore">localhost:3001/mystore</a></p>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;