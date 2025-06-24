const config = {
  // Environment
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Server Configuration
  PORT: process.env.PORT || 5000,
  HOST: process.env.HOST || 'localhost',
  
  // Database Configuration
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb+srv://ailexity:1XPAhxQgpSzHcoGN@cluster0.qvljupm.mongodb.net/digital-marketplace?retryWrites=true&w=majority',
  DB_NAME: 'digital-marketplace',
  
  // Frontend Configuration
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // JWT Configuration
  JWT: {
    SECRET: process.env.JWT_SECRET || 'digital-marketplace-super-secret-jwt-key-2024-change-in-production',
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
    REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '30d'
  },
  
  // Security Configuration
  SECURITY: {
    BCRYPT_SALT_ROUNDS: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12,
    RATE_LIMIT: {
      WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
      MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
    }
  },
  
  // File Upload Configuration
  UPLOAD: {
    MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
    UPLOAD_PATH: process.env.UPLOAD_PATH || './uploads',
    ALLOWED_FILE_TYPES: (process.env.ALLOWED_FILE_TYPES || 'jpg,jpeg,png,gif,pdf,zip,rar,mp4,mp3,doc,docx').split(',')
  },
  
  // Email Configuration
  EMAIL: {
    SERVICE: process.env.EMAIL_SERVICE || 'gmail',
    USER: process.env.EMAIL_USER || '',
    PASS: process.env.EMAIL_PASS || '',
    FROM: process.env.EMAIL_FROM || 'Digital Marketplace <noreply@digitalmarketplace.com>'
  },
  
  // Payment Configuration
  PAYMENT: {
    STRIPE: {
      SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
      PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY || '',
      WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || ''
    }
  },
  
  // Platform Configuration
  PLATFORM: {
    NAME: process.env.PLATFORM_NAME || 'Digital Marketplace',
    COMMISSION_RATE: parseFloat(process.env.PLATFORM_COMMISSION_RATE) || 10,
    ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@digitalmarketplace.com',
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'SecureAdmin123!'
  },
  
  // Logging Configuration
  LOGGING: {
    LEVEL: process.env.LOG_LEVEL || 'info',
    FILE: process.env.LOG_FILE || './logs/app.log',
    ENABLE_LOGGING: process.env.ENABLE_LOGGING === 'true' || true
  },
  
  // Development Settings
  DEVELOPMENT: {
    DEBUG: process.env.DEBUG === 'true' || true,
    ENABLE_CORS: process.env.ENABLE_CORS === 'true' || true
  }
};

module.exports = config; 