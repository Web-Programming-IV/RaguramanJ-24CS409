const TOKEN_KEY = 'quickbite_token';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Unable to reach the QuickBite backend server. Please verify the API is running.'
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && normalizedPath !== '/auth/login' && normalizedPath !== '/auth/register') {
      setStoredToken(null);
    }
    throw new Error(data.error || `Request failed with status ${response.status}.`);
  }

  return data;
}

export const healthApi = {
  check: () => apiRequest('/health'),
};

export const authApi = {
  login: (email, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  me: () => apiRequest('/auth/me'),
};

export const ordersApi = {
  list: () => apiRequest('/orders'),
  create: (payload) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateStatus: (orderId, status) =>
    apiRequest(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};

export const menuApi = {
  list: () => apiRequest('/menu'),
  create: (payload) =>
    apiRequest('/menu', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  toggleAvailability: (dishId) =>
    apiRequest(`/menu/${encodeURIComponent(dishId)}/toggle`, {
      method: 'PATCH',
    }),
};

export const usersApi = {
  list: () => apiRequest('/users'),
  create: (payload) =>
    apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateRole: (userId, payload) =>
    apiRequest(`/users/${encodeURIComponent(userId)}/role`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
};
