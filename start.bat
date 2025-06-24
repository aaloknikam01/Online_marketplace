@echo off
echo Starting Digital Marketplace Backend Server...
set PORT=5000
set NODE_ENV=development
set MONGODB_URI=mongodb+srv://ailexity:1XPAhxQgpSzHcoGN@cluster0.mongodb.net/digital-marketplace?retryWrites=true&w=majority
set JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-ailexity-2024
set JWT_EXPIRE=7d
set FRONTEND_URL=http://localhost:3000
echo Connecting to MongoDB Atlas...
echo Database: digital-marketplace
echo Starting server on port %PORT%...
node server.js 