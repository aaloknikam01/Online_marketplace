# 🚀 Digital Marketplace

A modern, full-stack digital marketplace platform built with Node.js, Express, MongoDB, and vanilla JavaScript.

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Seller, Buyer)
- Secure password hashing with bcrypt
- Email verification (ready for implementation)

### 👥 User Management
- User registration and login
- Profile management
- Role switching (Buyer ↔ Seller)
- Admin user management

### 🛍️ Marketplace Features
- Product catalog with categories
- Advanced search and filtering
- Product reviews and ratings
- Shopping cart and checkout
- Digital file downloads

### 💼 Seller Features
- Seller application system
- Product management dashboard
- Sales analytics
- Earnings tracking
- Payout management

### 🔧 Admin Features
- Platform administration
- User management
- Product moderation
- Analytics and reporting
- Platform settings

## 🏗️ Architecture

### Backend (Node.js + Express + MongoDB)
```
server/
├── config/           # Configuration files
├── models/           # MongoDB models
├── routes/           # API routes
├── middleware/       # Custom middleware
├── scripts/          # Utility scripts
└── uploads/          # File uploads
```

### Frontend (Vanilla JavaScript + HTML + CSS)
```
pages/                # HTML pages
├── buyer/           # Buyer-specific pages
├── seller/          # Seller-specific pages
└── admin/           # Admin-specific pages

assets/
├── css/             # Stylesheets
└── js/              # JavaScript files
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aaloknikam_project_E-Store
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure MongoDB**
   - Update `server/config/config.js` with your MongoDB Atlas credentials
   - Or set environment variables (see Configuration section)

4. **Create admin user**
   ```bash
   cd server
   node scripts/createAdmin.js
   ```

5. **Start the backend server**
   ```bash
   cd server
   node server.js
   ```

6. **Start the frontend server**
   ```bash
   # In the root directory
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## ⚙️ Configuration

### Environment Variables
Create a `.env` file in the `server/` directory:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Platform
PLATFORM_NAME=Digital Marketplace
PLATFORM_COMMISSION_RATE=10
ADMIN_EMAIL=admin@digitalmarketplace.com
ADMIN_PASSWORD=SecureAdmin123!
```

### MongoDB Atlas Setup
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Add your IP address to the whitelist
4. Create a database user
5. Get the connection string
6. Update the configuration

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Products
- `GET /api/products` - Get products (with filters)
- `POST /api/products` - Create product (sellers only)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `GET /api/admin/stats` - Get platform statistics

## 🔒 Security Features

- **Helmet.js** - Security headers
- **Rate limiting** - API request limiting
- **CORS** - Cross-origin resource sharing
- **Input validation** - Request data validation
- **Password hashing** - bcrypt encryption
- **JWT tokens** - Secure authentication

## 🎨 Frontend Features

- **Responsive design** - Mobile-friendly interface
- **Modern UI** - Clean and intuitive design
- **Real-time updates** - Dynamic content loading
- **Error handling** - User-friendly error messages
- **Loading states** - Visual feedback for operations

## 🧪 Testing

### Manual Testing
1. Register a new user
2. Login with credentials
3. Browse products
4. Apply to become a seller
5. Create products (as seller)
6. Purchase products (as buyer)
7. Access admin panel (as admin)

### API Testing
Use tools like Postman or curl to test API endpoints:

```bash
# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## 📦 Deployment

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Set environment variables
2. Configure MongoDB Atlas
3. Deploy the `server/` directory

### Frontend Deployment (Netlify/Vercel/GitHub Pages)
1. Update API URLs in configuration
2. Deploy the root directory (excluding `server/`)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Contact: admin@digitalmarketplace.com

## 🔄 Version History

### v1.0.0 (Current)
- Initial release
- Basic marketplace functionality
- MongoDB integration
- User authentication
- Product management
- Admin panel

---

**Built with ❤️ for the digital marketplace community** 