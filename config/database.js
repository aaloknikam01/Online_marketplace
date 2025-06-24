const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB Atlas connection string with your credentials
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://ailexity:1XPAhxQgpSzHcoGN@cluster0.qvljupm.mongodb.net/digital-marketplace?retryWrites=true&w=majority';
    
    console.log('🔄 Connecting to MongoDB Atlas...');
    console.log('📡 Database: digital-marketplace');
    
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🔌 Connection State: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ MongoDB disconnected');
    });
    
    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
    });
    
    return conn;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    
    if (error.message.includes('IP')) {
      console.log('💡 Tip: Make sure your IP address is whitelisted in MongoDB Atlas');
      console.log('🌐 Go to: Network Access > Add IP Address > Add Current IP Address');
    }
    
    if (error.message.includes('authentication')) {
      console.log('🔑 Check your MongoDB Atlas username and password');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB; 