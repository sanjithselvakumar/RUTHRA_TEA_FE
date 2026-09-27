// Centralized API Configuration for Ruthra Tea Frontend

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/RUTHRA_TEA_BE/api/v1';

export const fetchApi = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  const token = localStorage.getItem('ruthra_token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn(`API request error on ${endpoint}:`, error);
    return { success: false, message: error.message || 'Network communication error', data: null };
  }
};

// Auth API Calls
export const loginApi = async (email, password) => {
  return await fetchApi('/auth/login', {
    method: 'POST',
    body: { email, password }
  });
};

export const registerApi = async (userData) => {
  return await fetchApi('/auth/register', {
    method: 'POST',
    body: userData
  });
};

export const getCurrentUserApi = async () => {
  return await fetchApi('/auth/me');
};

export const logoutApi = async () => {
  return await fetchApi('/auth/logout', { method: 'POST' });
};

// User Profile API Calls
export const updateProfileApi = async (profileData) => {
  return await fetchApi('/users/profile', {
    method: 'PUT',
    body: profileData
  });
};

// Products & Categories API Calls
export const getCategoriesApi = async () => {
  return await fetchApi('/categories');
};

export const getProductsApi = async (category = '', search = '') => {
  const params = new URLSearchParams();
  if (category && category !== 'ALL' && category !== 'All') {
    params.append('category', category);
  }
  if (search) {
    params.append('search', search);
  }
  const queryStr = params.toString() ? `?${params.toString()}` : '';
  return await fetchApi(`/products${queryStr}`);
};

export const getProductByIdApi = async (id) => {
  return await fetchApi(`/products?id=${encodeURIComponent(id)}`);
};

// Gallery API Calls
export const getGalleryApi = async (category = 'all') => {
  return await fetchApi(`/gallery?category=${encodeURIComponent(category)}`);
};

// Enquiries API Calls
export const submitEnquiryApi = async (formData) => {
  return await fetchApi('/enquiries', {
    method: 'POST',
    body: formData
  });
};

// Orders API Calls
export const getMyOrdersApi = async () => {
  return await fetchApi('/orders/my-orders');
};

export const getSingleMyOrderApi = async (id) => {
  return await fetchApi(`/orders/my-orders?id=${encodeURIComponent(id)}`);
};

export const createOrderApi = async (orderData) => {
  let res = await fetchApi('/orders/index.php', {
    method: 'POST',
    body: orderData
  });
  if (!res.success && (res.message === 'Failed to fetch' || res.message?.includes('Network communication error'))) {
    res = await fetchApi('/orders', {
      method: 'POST',
      body: orderData
    });
  }
  return res;
};

// Alias exports for backward compatibility
export const submitEnquiry = submitEnquiryApi;
export const getProducts = getProductsApi;
export const getProductById = getProductByIdApi;
export const getGallery = getGalleryApi;
