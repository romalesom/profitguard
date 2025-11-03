import config from '../config';
import auth from './auth';

const API_BASE_URL = `${config.apiBaseUrl}/api`;

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error: ${response.status} - ${errorText}`);
  }

  // Handle empty responses (e.g., DELETE)
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return await response.json();
  }

  return null;
}

// Helper to get customerId from auth
function getCustomerId() {
  const customerId = auth.getCustomerId();
  if (!customerId) {
    throw new Error('Not logged in. Please login first.');
  }
  return customerId;
}

// Master Data API
export const masterDataApi = {
  getLatest: () => {
    const customerId = getCustomerId();
    return apiCall(`/masterdata?customerId=${customerId}`);
  },

  create: (data) => {
    const customerId = getCustomerId();
    return apiCall('/masterdata', {
      method: 'POST',
      body: JSON.stringify({ ...data, customerId }),
    });
  },

  update: (data) => {
    const customerId = getCustomerId();
    return apiCall('/masterdata', {
      method: 'PUT',
      body: JSON.stringify({ ...data, customerId }),
    });
  },
};

// Orders API
export const ordersApi = {
  getAll: () => {
    const customerId = getCustomerId();
    return apiCall(`/orders?customerId=${customerId}`);
  },

  getById: (id) => {
    const customerId = getCustomerId();
    return apiCall(`/orders/${id}?customerId=${customerId}`);
  },

  create: (data) => {
    const customerId = getCustomerId();
    return apiCall('/orders', {
      method: 'POST',
      body: JSON.stringify({ ...data, customerId }),
    });
  },

  update: (id, data) => {
    const customerId = getCustomerId();
    return apiCall(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...data, customerId }),
    });
  },

  delete: (id) => {
    const customerId = getCustomerId();
    return apiCall(`/orders/${id}?customerId=${customerId}`, {
      method: 'DELETE',
    });
  },
};
