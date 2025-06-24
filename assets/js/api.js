// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// API Helper Functions
class DigitalMarketplaceAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('authToken');
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }

  // Get authentication headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Generic API request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication Methods
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  async logout() {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.setToken(null);
    }
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  async changePassword(passwordData) {
    return this.request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  }

  // User Profile Methods
  async getUserProfile() {
    return this.request('/users/profile');
  }

  async updateUserProfile(profileData) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getUserStats() {
    return this.request('/users/stats');
  }

  // Product Methods
  async getProducts(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const endpoint = queryParams ? `/products?${queryParams}` : '/products';
    return this.request(endpoint);
  }

  async getProduct(productId) {
    return this.request(`/products/${productId}`);
  }

  async createProduct(productData) {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(productId, productData) {
    return this.request(`/products/${productId}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(productId) {
    return this.request(`/products/${productId}`, {
      method: 'DELETE',
    });
  }

  // Order Methods
  async getOrders() {
    return this.request('/orders');
  }

  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrder(orderId) {
    return this.request(`/orders/${orderId}`);
  }

  // Admin Methods
  async getAdminStats() {
    return this.request('/admin/stats');
  }

  async getAllUsers() {
    return this.request('/admin/users');
  }

  async updateUserStatus(userId, status) {
    return this.request(`/admin/users/${userId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Health Check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create global API instance
const api = new DigitalMarketplaceAPI();

// Migration Helper Functions
class DataMigration {
  // Migrate localStorage users to MongoDB
  async migrateUsers() {
    try {
      const localUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const migratedUsers = [];

      for (const user of localUsers) {
        try {
          // Skip if user already exists in MongoDB
          const userData = {
            name: user.name,
            email: user.email,
            password: user.password || 'defaultPassword123', // You may need to handle this
            role: user.role,
            businessName: user.businessName,
            businessType: user.businessType,
            speciality: user.speciality,
          };

          const response = await api.register(userData);
          if (response.success) {
            migratedUsers.push(user.email);
            console.log(`✅ Migrated user: ${user.email}`);
          }
        } catch (error) {
          console.log(`⚠️ User ${user.email} may already exist or migration failed:`, error.message);
        }
      }

      return migratedUsers;
    } catch (error) {
      console.error('Migration error:', error);
      return [];
    }
  }

  // Test API connection
  async testConnection() {
    try {
      const health = await api.healthCheck();
      console.log('✅ API Connection successful:', health);
      return true;
    } catch (error) {
      console.error('❌ API Connection failed:', error);
      return false;
    }
  }
}

// Create migration instance
const migration = new DataMigration();

// Auto-test connection when script loads
migration.testConnection().then(connected => {
  if (connected) {
    console.log('🚀 Digital Marketplace API is ready!');
    console.log('📡 Backend URL:', API_BASE_URL);
  } else {
    console.warn('⚠️ Backend API is not available. Using localStorage fallback.');
  }
});

// Export for use in other scripts
window.DigitalMarketplaceAPI = api;
window.DataMigration = migration; 