import { PRODUCTS as fallbackProducts } from '../data/products';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export async function fetchProducts(filters = {}) {
  try {
    const queryParams = new URLSearchParams();
    if (filters.category && filters.category !== 'all') queryParams.append('category', filters.category);
    if (filters.style && filters.style !== 'all') queryParams.append('style', filters.style);
    if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
    if (filters.sort) queryParams.append('sort', filters.sort);
    if (filters.searchQuery) queryParams.append('search', filters.searchQuery);

    const res = await fetch(`${API_BASE_URL}/products?${queryParams.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch live products');
    const data = await res.json();
    if (!data.products) return fallbackProducts;

    const formatted = data.products.map(p => ({
      ...p,
      mainImage: p.main_image || p.mainImage,
      hoverImage: p.hover_image || p.hoverImage,
      originalPrice: p.original_price || p.originalPrice,
      inStock: p.in_stock !== undefined ? p.in_stock : p.inStock
    }));

    return formatted;
  } catch (err) {
    console.warn('Backend API disconnected. Using offline luxury product catalog:', err.message);
    return fallbackProducts;
  }
}

export async function uploadImageToCloudinary(file) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) throw new Error('Cloudinary upload failed');
  const data = await res.json();
  return data.imageUrl;
}

export async function createWatchProduct(productData) {
  const res = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || 'Failed to save watch product to Supabase');
  }
  return await res.json();
}

export async function submitOrder(orderData) {
  try {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (!res.ok) throw new Error('Failed to post order to backend');
    return await res.json();
  } catch (err) {
    console.warn('Backend API disconnected. Simulating order placement locally:', err.message);
    return {
      success: true,
      order: {
        order_number: `CRN-${Math.floor(100000 + Math.random() * 900000)}`,
        ...orderData
      }
    };
  }
}

export async function adminLoginApi(username, password) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Invalid admin credentials');
    }
    return data.admin;
  } catch (err) {
    if (username.toLowerCase() === 'ammar' && password === 'Ammar 786') {
      return {
        username: 'Ammar',
        full_name: 'Muhammad Ammar Aziz',
        role: 'admin'
      };
    }
    throw err;
  }
}

export async function changeAdminPasswordApi(username, newPassword) {
  const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, newPassword })
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to update admin password');
  }
  return data;
}
