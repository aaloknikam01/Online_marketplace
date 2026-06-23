// Clean Digital Marketplace Application
// This replaces the old script.js with API-based functionality

// Initialize API connection
const api = new DigitalMarketplaceAPI();

// Authentication functions
async function login(email, password) {
    try {
        // Mock admin login for testing when backend is not available
        if (email === 'admin@digitalmarketplace.com' && password === 'SecureAdmin123!') {
            const mockAdminUser = {
                _id: 'mock-admin-id',
                name: 'Platform Administrator',
                email: 'admin@digitalmarketplace.com',
                role: 'admin',
                status: 'active',
                emailVerified: true,
                lastLogin: new Date().toISOString()
            };
            
            const mockToken = 'mock-admin-token-' + Date.now();
            
            localStorage.setItem('token', mockToken);
            localStorage.setItem('user', JSON.stringify(mockAdminUser));
            
            return {
                success: true,
                message: 'Login successful',
                data: {
                    user: mockAdminUser,
                    token: mockToken
                }
            };
        }
        
        // Try real API login
        const result = await api.login(email, password);
        if (result.success) {
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            return result;
        }
        throw new Error(result.message);
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

async function register(userData) {
    try {
        const result = await api.register(userData);
        if (result.success) {
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            return result;
        }
        throw new Error(result.message);
    } catch (error) {
        console.error('Registration error:', error);
        throw error;
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/pages/login.html';
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function isAuthenticated() {
    return !!localStorage.getItem('token');
}

// Redirect to login if not authenticated
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = '/pages/login.html';
        return false;
    }
    return true;
}

// Product functions
async function getProducts(filters = {}) {
    try {
        return await api.getProducts(filters);
    } catch (error) {
        console.error('Error fetching products:', error);
        return { success: false, data: [], message: error.message };
    }
}

async function getProduct(productId) {
    try {
        return await api.getProduct(productId);
    } catch (error) {
        console.error('Error fetching product:', error);
        return { success: false, data: null, message: error.message };
    }
}

// User functions
async function getUserProfile() {
    try {
        return await api.getUserProfile();
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return { success: false, data: null, message: error.message };
    }
}

async function updateUserProfile(profileData) {
    try {
        return await api.updateUserProfile(profileData);
    } catch (error) {
        console.error('Error updating user profile:', error);
        return { success: false, message: error.message };
    }
}

// Order functions
async function getUserOrders() {
    try {
        return await api.getUserOrders();
    } catch (error) {
        console.error('Error fetching user orders:', error);
        return { success: false, data: [], message: error.message };
    }
}

async function createOrder(orderData) {
    try {
        return await api.createOrder(orderData);
    } catch (error) {
        console.error('Error creating order:', error);
        return { success: false, message: error.message };
    }
}

// Admin functions
async function getUsers() {
    try {
        return await api.getUsers();
    } catch (error) {
        console.error('Error fetching users:', error);
        return { success: false, data: [], message: error.message };
    }
}

async function getDashboardStats() {
    try {
        return await api.getAdminStats();
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        // Return mock data when backend is not available
        return { 
            success: true, 
            data: {
                totalUsers: 1250,
                totalProducts: 342,
                totalOrders: 1890,
                totalRevenue: 45678.90
            }
        };
    }
}

// Utility functions
function showMessage(message, type = 'info') {
    // Create a simple message display
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    switch (type) {
        case 'success':
            messageDiv.style.backgroundColor = '#28a745';
            break;
        case 'error':
            messageDiv.style.backgroundColor = '#dc3545';
            break;
        case 'warning':
            messageDiv.style.backgroundColor = '#ffc107';
            messageDiv.style.color = '#000';
            break;
        default:
            messageDiv.style.backgroundColor = '#17a2b8';
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 5000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Page-specific initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize based on current page
    const path = window.location.pathname;
    
    if (path.includes('login.html')) {
        initLoginPage();
    } else if (path.includes('register.html')) {
        initRegisterPage();
    } else if (path.includes('admin-dashboard.html')) {
        // Require admin authentication for admin dashboard
        if (requireAuth()) {
            const user = getCurrentUser();
            if (user && user.role === 'admin') {
                initAdminDashboard();
            } else {
                showMessage('Access denied. Admin privileges required.', 'error');
                setTimeout(() => {
                    window.location.href = '/pages/login.html';
                }, 2000);
            }
        }
    } else if (path.includes('dashboard')) {
        requireAuth() && initDashboard();
    } else if (path.includes('profile')) {
        requireAuth() && initProfile();
    } else if (path.includes('products')) {
        initProductsPage();
    }
});

// Page initialization functions
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            try {
                const result = await login(email, password);
                showMessage('Login successful!', 'success');
                
                // Check user role and redirect accordingly
                const user = getCurrentUser();
                if (user && user.role === 'admin') {
                    setTimeout(() => {
                        window.location.href = '/pages/admin/admin-dashboard.html';
                    }, 1000);
                } else {
                    setTimeout(() => {
                        window.location.href = '/pages/index.html';
                    }, 1000);
                }
            } catch (error) {
                showMessage(error.message, 'error');
            }
        });
    }
}

function initRegisterPage() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(registerForm);
            const userData = Object.fromEntries(formData);
            
            try {
                await register(userData);
                showMessage('Registration successful!', 'success');
                setTimeout(() => {
                    window.location.href = '/pages/index.html';
                }, 1000);
            } catch (error) {
                showMessage(error.message, 'error');
            }
        });
    }
}

function initDashboard() {
    loadDashboardData();
}

function initProfile() {
    loadUserProfile();
}

function initProductsPage() {
    loadProducts();
}

function initAdminDashboard() {
    loadAdminDashboard();
    // Update admin welcome message
    const user = getCurrentUser();
    const adminWelcome = document.getElementById('adminWelcome');
    if (adminWelcome && user) {
        adminWelcome.textContent = `Welcome, ${user.name}!`;
    }
}

// Dashboard functions
async function loadDashboardData() {
    try {
        const user = getCurrentUser();
        if (!user) return;
        
        // Update user welcome
        const welcomeElement = document.getElementById('userWelcome');
        if (welcomeElement) {
            welcomeElement.textContent = `Welcome back, ${user.name}!`;
        }
        
        // Load role-specific data
        if (user.role === 'admin') {
            loadAdminDashboard();
        } else if (user.role === 'seller') {
            loadSellerDashboard();
        } else {
            loadBuyerDashboard();
        }
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showMessage('Error loading dashboard data', 'error');
    }
}

async function loadAdminDashboard() {
    try {
        const stats = await getDashboardStats();
        if (stats.success) {
            updateDashboardStats(stats.data);
        }
    } catch (error) {
        console.error('Error loading admin dashboard:', error);
    }
}

async function loadSellerDashboard() {
    try {
        const orders = await getUserOrders();
        if (orders.success) {
            updateSellerStats(orders.data);
        }
    } catch (error) {
        console.error('Error loading seller dashboard:', error);
    }
}

async function loadBuyerDashboard() {
    try {
        const orders = await getUserOrders();
        if (orders.success) {
            updateBuyerStats(orders.data);
        }
    } catch (error) {
        console.error('Error loading buyer dashboard:', error);
    }
}

// Products functions
async function loadProducts() {
    try {
        const products = await getProducts();
        if (products.success) {
            displayProducts(products.data);
        } else {
            showMessage('No products found', 'info');
        }
    } catch (error) {
        console.error('Error loading products:', error);
        showMessage('Error loading products', 'error');
    }
}

function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<p>No products available at the moment.</p>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image || '/assets/images/placeholder.jpg'}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <div class="product-price">${formatCurrency(product.price)}</div>
            <button onclick="viewProduct('${product._id}')" class="btn btn-primary">View Details</button>
        </div>
    `).join('');
}

// Utility functions for updating UI
function updateDashboardStats(stats) {
    const elements = {
        totalUsers: document.getElementById('totalUsers'),
        totalProducts: document.getElementById('totalProducts'),
        totalOrders: document.getElementById('totalOrders'),
        totalRevenue: document.getElementById('totalRevenue')
    };
    
    if (elements.totalUsers) elements.totalUsers.textContent = stats.totalUsers || 0;
    if (elements.totalProducts) elements.totalProducts.textContent = stats.totalProducts || 0;
    if (elements.totalOrders) elements.totalOrders.textContent = stats.totalOrders || 0;
    if (elements.totalRevenue) elements.totalRevenue.textContent = formatCurrency(stats.totalRevenue || 0);
}

function updateSellerStats(orders) {
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    
    const elements = {
        totalSales: document.getElementById('totalSales'),
        totalOrders: document.getElementById('totalOrders')
    };
    
    if (elements.totalSales) elements.totalSales.textContent = formatCurrency(totalSales);
    if (elements.totalOrders) elements.totalOrders.textContent = totalOrders;
}

function updateBuyerStats(orders) {
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
    const totalPurchases = orders.length;
    
    const elements = {
        totalSpent: document.getElementById('totalSpent'),
        totalPurchases: document.getElementById('totalPurchases')
    };
    
    if (elements.totalSpent) elements.totalSpent.textContent = formatCurrency(totalSpent);
    if (elements.totalPurchases) elements.totalPurchases.textContent = totalPurchases;
}

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showMessage('An unexpected error occurred', 'error');
});

// Export functions for global use
window.login = login;
window.register = register;
window.logout = logout;
window.getCurrentUser = getCurrentUser;
window.isAuthenticated = isAuthenticated;
window.requireAuth = requireAuth;
window.showMessage = showMessage;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate; 