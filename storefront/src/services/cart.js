// Giỏ hàng lưu trong localStorage
export const getCart = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product, quantity = 1) => {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
        // Sản phẩm đã có trong giỏ → tăng số lượng
        cart[existingIndex].quantity += quantity;
    } else {
        // Sản phẩm mới → thêm vào giỏ
        cart.push({
            ...product,
            quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
};

export const updateCartItem = (productId, quantity) => {
    const cart = getCart();
    const index = cart.findIndex(item => item.id === productId);

    if (index > -1) {
        if (quantity <= 0) {
            cart.splice(index, 1); // Xóa nếu số lượng = 0
        } else {
            cart[index].quantity = quantity;
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
};

export const removeFromCart = (productId) => {
    const cart = getCart().filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
};

export const clearCart = () => {
    localStorage.removeItem('cart');
    return [];
};

export const getCartTotal = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartCount = () => {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
};