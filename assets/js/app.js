// ==============================================
// DIGITAL MARKETPLACE - FRONTEND APPLICATION
// ==============================================

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
const API = new DigitalMarketplaceAPI(API_BASE_URL);

// Application State
let currentUser = null;
let authToken = null;

// ==============================================
// AUTHENTICATION FUNCTIONS
// ==============================================

// Initialize authentication on page load
async function initializeAuth() {
  const token = localStorage.getItem('authToken');
  const userData = localStorage.getItem('currentUser');
  
  if (token && userData) {
    authToken = token;
    currentUser = JSON.parse(userData);
    API.setAuthToken(token);
    
    // Verify token is still valid
    try {
      const response = await API.get('/auth/verify');
      if (!response.success) {
        logout();
      }
    } catch (error) {
      console.error('Token verification failed:', error);
      logout();
    }
  }
  
  updateUIForAuthState();
}

// Login function
async function login(email, password) {
  try {
    const response = await API.post('/auth/login', { email, password });
    
    if (response.success) {
      authToken = response.data.token;
      currentUser = response.data.user;
      
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      
      API.setAuthToken(authToken);
      updateUIForAuthState();
      
      // Redirect based on user role
      if (currentUser.role === 'admin') {
        window.location.href = 'admin-dashboard.html';
      } else {
        window.location.href = 'index.html';
      }
      
      return { success: true };
    } else {
      return { success: false, message: response.message };
    }
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Login failed. Please try again.' };
  }
}

// Register function
async function register(userData) {
  try {
    const response = await API.post('/auth/register', userData);
    
    if (response.success) {
      authToken = response.data.token;
      currentUser = response.data.user;
      
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      
      API.setAuthToken(authToken);
      updateUIForAuthState();
      
      window.location.href = 'index.html';
      return { success: true };
    } else {
      return { success: false, message: response.message };
    }
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, message: 'Registration failed. Please try again.' };
  }
}

// Logout function
function logout() {
  authToken = null;
  currentUser = null;
  
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  
  API.clearAuthToken();
  
  window.location.href = 'login.html';
}

// Update UI based on authentication state
function updateUIForAuthState() {
  const userWelcomeElements = document.querySelectorAll('[id$="Welcome"]');
  
  userWelcomeElements.forEach(element => {
    if (currentUser) {
      element.textContent = `Welcome, ${currentUser.name}!`;
    } else {
      element.textContent = '';
    }
  });
  
  // Show/hide elements based on auth state
  const authRequiredElements = document.querySelectorAll('[data-auth-required]');
  const guestOnlyElements = document.querySelectorAll('[data-guest-only]');
  
  authRequiredElements.forEach(element => {
    element.style.display = currentUser ? 'block' : 'none';
  });
  
  guestOnlyElements.forEach(element => {
    element.style.display = currentUser ? 'none' : 'block';
  });
}

// ==============================================
// PRODUCT FUNCTIONS
// ==============================================

// Load products from API
async function loadProducts(filters = {}) {
  try {
    showLoadingState();
    
    const queryParams = new URLSearchParams(filters).toString();
    const response = await API.get(`/products?${queryParams}`);
    
    if (response.success) {
      displayProducts(response.data.products);
      updateProductStats(response.data);
    } else {
      showError('Failed to load products');
    }
  } catch (error) {
    console.error('Error loading products:', error);
    showError('Failed to load products');
  } finally {
    hideLoadingState();
  }
}

// Display products in the UI
function displayProducts(products) {
  const productsContainer = document.getElementById('productsGrid');
  if (!productsContainer) return;
  
  if (products.length === 0) {
    productsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No products found</h3>
        <p>Be the first to add a product to the marketplace!</p>
      </div>
    `;
    return;
  }
  
  productsContainer.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Create product card HTML
function createProductCard(product) {
  return `
    <div class="product-card" data-product-id="${product._id}">
      <div class="product-image">
        <img src="${product.images?.[0] || '/assets/images/placeholder.jpg'}" 
             alt="${product.name}" 
             onerror="this.src='/assets/images/placeholder.jpg'">
        <div class="product-overlay">
          <button onclick="viewProductDetails('${product._id}')" class="btn-primary">
            View Details
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description.substring(0, 100)}...</p>
        <div class="product-meta">
          <span class="product-category">${product.category}</span>
          <span class="product-price">$${product.price}</span>
        </div>
        <div class="product-seller">
          <span>by ${product.seller?.name || 'Unknown'}</span>
          <div class="product-rating">
            ${'★'.repeat(Math.floor(product.rating || 0))}
            <span>(${product.reviewCount || 0})</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==============================================
// USER PROFILE FUNCTIONS
// ==============================================

// Load user profile
async function loadUserProfile() {
  if (!currentUser) return;
  
  try {
    const response = await API.get('/users/profile');
    
    if (response.success) {
      updateProfileForm(response.data.user);
    }
  } catch (error) {
    console.error('Error loading profile:', error);
  }
}

// Update profile form with user data
function updateProfileForm(user) {
  const nameField = document.getElementById('profileName');
  const emailField = document.getElementById('profileEmail');
  const phoneField = document.getElementById('profilePhone');
  
  if (nameField) nameField.value = user.name || '';
  if (emailField) emailField.value = user.email || '';
  if (phoneField) phoneField.value = user.phone || '';
}

// Save user profile
async function saveProfile(formData) {
  try {
    const response = await API.put('/users/profile', formData);
    
    if (response.success) {
      currentUser = { ...currentUser, ...response.data.user };
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      showSuccess('Profile updated successfully!');
      return { success: true };
    } else {
      return { success: false, message: response.message };
    }
  } catch (error) {
    console.error('Error saving profile:', error);
    return { success: false, message: 'Failed to save profile' };
  }
}

// ==============================================
// UTILITY FUNCTIONS
// ==============================================

// Show loading state
function showLoadingState() {
  const loadingElement = document.getElementById('loadingState');
  if (loadingElement) {
    loadingElement.style.display = 'block';
  }
}

// Hide loading state
function hideLoadingState() {
  const loadingElement = document.getElementById('loadingState');
  if (loadingElement) {
    loadingElement.style.display = 'none';
  }
}

// Show success message
function showSuccess(message) {
  // Create or update success notification
  let notification = document.getElementById('successNotification');
  if (!notification) {
    notification = document.createElement('div');
    notification.id = 'successNotification';
    notification.className = 'notification success';
    document.body.appendChild(notification);
  }
  
  notification.textContent = message;
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 3000);
}

// Show error message
function showError(message) {
  // Create or update error notification
  let notification = document.getElementById('errorNotification');
  if (!notification) {
    notification = document.createElement('div');
    notification.id = 'errorNotification';
    notification.className = 'notification error';
    document.body.appendChild(notification);
  }
  
  notification.textContent = message;
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 5000);
}

// ==============================================
// EVENT LISTENERS
// ==============================================

// Login form handler
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('loginError');
    
    const result = await login(email, password);
    
    if (!result.success) {
      errorElement.textContent = result.message;
    }
  });
}

// Registration form handler
if (document.getElementById('registerForm')) {
  document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('regName').value,
      email: document.getElementById('regEmail').value,
      password: document.getElementById('regPassword').value,
      role: 'buyer'
    };
    
    const errorElement = document.getElementById('registerError');
    const result = await register(formData);
    
    if (!result.success) {
      errorElement.textContent = result.message;
    }
  });
}

// Profile form handler
if (document.getElementById('profileForm')) {
  document.getElementById('profileForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('profileName').value,
      phone: document.getElementById('profilePhone').value
    };
    
    await saveProfile(formData);
  });
}

// ==============================================
// INITIALIZATION
// ==============================================

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', async function() {
  console.log('🚀 Digital Marketplace Frontend Initialized');
  
  // Initialize authentication
  await initializeAuth();
  
  // Load page-specific content
  const currentPage = window.location.pathname.split('/').pop();
  
  switch (currentPage) {
    case 'index.html':
    case '':
      if (currentUser) {
        loadProducts();
      }
      break;
      
    case 'buyer-products.html':
      loadProducts();
      break;
      
    case 'user-profile.html':
      loadUserProfile();
      break;
      
    default:
      console.log(`Page ${currentPage} loaded`);
  }
});

// Export functions for global access
window.login = login;
window.register = register;
window.logout = logout;
window.loadProducts = loadProducts;
window.saveProfile = saveProfile; 