# DigiHub - Modern Digital E-Store

A beautiful, modern digital marketplace built with vanilla JavaScript, HTML, and CSS. DigiHub provides a seamless shopping experience for digital products with a clean, responsive design.

## ✨ Features

### 🛍️ **Shopping Experience**
- **Modern Product Catalog**: Browse digital products with beautiful cards and filtering
- **Smart Search**: Find products quickly with real-time search functionality
- **Category Filtering**: Filter by music, eBooks, templates, photography, and courses
- **Sorting Options**: Sort by price, rating, or newest first

### 🛒 **Shopping Cart**
- **Persistent Cart**: Items saved in localStorage across sessions
- **Quantity Controls**: Easy quantity adjustment with +/- buttons
- **Real-time Updates**: Cart badge shows total items instantly
- **Order Summary**: Clear breakdown of subtotal, tax, and total

### 🔐 **User Authentication**
- **Modern Login/Register**: Clean forms with password strength indicators
- **Social Login**: Google and Facebook integration (UI ready)
- **Session Management**: Automatic login state management
- **Password Security**: Visual password strength meter

### 📱 **Responsive Design**
- **Mobile-First**: Optimized for all device sizes
- **Modern UI**: Clean, minimalist design with smooth animations
- **Accessibility**: Keyboard navigation and screen reader friendly
- **Performance**: Fast loading with optimized assets

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation
1. Clone or download the project
2. Open `index.html` in your browser
3. Start exploring the digital marketplace!

### Alternative: Using a Local Server
For the best experience, serve the files using a local server:

   ```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have serve installed)
npx serve -l 8000

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📁 Project Structure

```
DigiHub/
├── index.html                 # Main landing page
├── pages/
│   ├── login.html            # User login page
│   ├── register.html         # User registration page
│   └── buyer/
│       ├── buyer-products.html    # Product catalog
│       ├── shopping-cart.html     # Shopping cart
│       ├── buyer-wishlist.html    # Wishlist (placeholder)
│       └── buyer-purchases.html   # Purchase history (placeholder)
├── assets/
│   ├── css/                  # Stylesheets
│   ├── js/                   # JavaScript files
│   └── images/               # Product images
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary**: `#667eea` (Modern blue)
- **Secondary**: `#764ba2` (Purple gradient)
- **Success**: `#27ae60` (Green)
- **Warning**: `#f39c12` (Orange)
- **Error**: `#e74c3c` (Red)
- **Neutral**: `#333`, `#666`, `#999`, `#e9ecef`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Modern, clean, and highly readable**

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Hover effects with smooth transitions
- **Forms**: Clean inputs with focus states
- **Navigation**: Sticky header with smooth scrolling

## 🛠️ Technical Details

### Frontend Technologies
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks, pure JS
- **LocalStorage**: Client-side data persistence
- **Font Awesome**: Icons
- **Google Fonts**: Typography

### Key Features
- **Progressive Enhancement**: Works without JavaScript
- **Local Storage**: Cart and user data persistence
- **Responsive Images**: Optimized for all screen sizes
- **Smooth Animations**: CSS transitions and transforms
- **Form Validation**: Client-side validation with visual feedback

## 🛒 Shopping Flow

1. **Browse Products**: Visit the main page or products page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Cart badge shows item count, click to view
4. **Checkout**: Review items and proceed to checkout
5. **Purchase**: Complete the purchase (demo mode)

## 🔧 Customization

### Adding Products
Edit the `products` array in `pages/buyer/buyer-products.html`:

```javascript
const products = [
    {
        id: 1,
        title: "Your Product",
        description: "Product description",
        price: 29.99,
        category: "music",
        image: "path/to/image.jpg",
        rating: 4.8,
        ratingCount: 124,
        featured: true
    }
    // Add more products...
];
```

### Styling
- Modify colors in CSS custom properties
- Update fonts in the Google Fonts import
- Adjust spacing and layout in the CSS files

### Features
- Add new categories in the filter dropdown
- Implement real payment processing
- Add user profiles and settings
- Create seller dashboard

## 🌟 Demo Features

### Sample Products
- Music Loops Bundle ($29.99)
- Digital Marketing EBook ($19.99)
- Premium Photo Pack ($14.99)
- Website Template Bundle ($39.99)
- JavaScript Masterclass ($49.99)
- UI/UX Design Kit ($24.99)

### Demo Functionality
- **Login**: Any email/password combination works
- **Registration**: Creates demo account
- **Cart**: Fully functional with localStorage
- **Search**: Real-time product filtering
- **Checkout**: Simulated payment process

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For support or questions:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**DigiHub** - Your modern digital marketplace for creative content. 🚀 