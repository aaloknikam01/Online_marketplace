const mongoose = require('mongoose');
const User = require('../models/User');
const config = require('../config/config');

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ 
      email: config.PLATFORM.ADMIN_EMAIL 
    });
    
    if (existingAdmin) {
      console.log('⚠️ Admin user already exists');
      console.log(`📧 Email: ${existingAdmin.email}`);
      process.exit(0);
    }
    
    // Create admin user
    const adminUser = new User({
      name: 'Platform Administrator',
      email: config.PLATFORM.ADMIN_EMAIL,
      password: config.PLATFORM.ADMIN_PASSWORD,
      role: 'admin',
      status: 'active',
      emailVerified: true
    });
    
    await adminUser.save();
    
    console.log('🎉 Admin user created successfully!');
    console.log('📧 Email:', config.PLATFORM.ADMIN_EMAIL);
    console.log('🔑 Password:', config.PLATFORM.ADMIN_PASSWORD);
    console.log('⚠️ Please change the password after first login');
    
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run the script
createAdmin(); 