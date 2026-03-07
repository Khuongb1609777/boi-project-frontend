const API_URL = '/api';

export const fetchCategories = async () => {
    const res = await fetch(`${API_URL}/categories`);
    return res.json();
};

export const fetchProducts = async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_URL}/products?${query}`);
    return res.json();
};

export const fetchProductById = async (id) => {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) return null;
    return res.json();
};

export const postOrder = async (orderData) => {
    const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    });
    return res.json();
};
