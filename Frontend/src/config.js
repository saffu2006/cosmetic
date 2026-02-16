// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER: `${API_BASE_URL}/api/auth/register`,
    USERS: `${API_BASE_URL}/api/auth/users`,
    DELETE_USER: (id) => `${API_BASE_URL}/api/auth/user/${id}`
  },
  PRODUCTS: {
    GET_ALL: `${API_BASE_URL}/api/products`,
    CREATE: `${API_BASE_URL}/api/products`,
    UPDATE: (id) => `${API_BASE_URL}/api/products/${id}`,
    DELETE: (id) => `${API_BASE_URL}/api/products/${id}`
  },
  BILLS: {
    GET_ALL: `${API_BASE_URL}/api/bills`,
    CREATE: `${API_BASE_URL}/api/bills`
  },
  FEEDBACK: {
    CREATE: `${API_BASE_URL}/api/feedback`
  }
};

// Helper function to check if backend is available
export const checkBackendConnection = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/`, {
      method: 'GET',
      timeout: 5000
    });
    return response.ok;
  } catch (error) {
    console.error('Backend connection failed:', error);
    return false;
  }
};

export default API_ENDPOINTS;