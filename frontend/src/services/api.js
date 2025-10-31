import config from '../config';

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

// Master Data API
export const masterDataApi = {
  getLatest: () => apiCall('/masterdata'),

  create: (data) => apiCall('/masterdata', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  update: (data) => apiCall('/masterdata', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
};

// Orders API
export const ordersApi = {
  getAll: () => apiCall('/orders'),

  getById: (id) => apiCall(`/orders/${id}`),

  create: (data) => apiCall('/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  update: (id, data) => apiCall(`/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  delete: (id) => apiCall(`/orders/${id}`, {
    method: 'DELETE',
  }),
};
