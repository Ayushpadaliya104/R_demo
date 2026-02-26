import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/EasyCart_DB');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Seed Users
    const users = await User.insertMany([
      {
        name: 'Admin',
        email: 'admin@easycart.com',
        password: 'admin123',
        role: 'admin'
      },
      {
        name: 'User',
        email: 'user@example.com',
        password: 'password123',
        role: 'user'
      }
    ]);
    console.log('✓ Users seeded:', users.length);

    // Seed Categories
    const categories = await Category.insertMany([
      { name: 'Electronics', description: 'Electronic devices and gadgets' },
      { name: 'Accessories', description: 'Phone and computer accessories' },
      { name: 'Audio', description: 'Audio equipment and speakers' }
    ]);
    console.log('✓ Categories seeded:', categories.length);

    // Seed Products
    const products = await Product.insertMany([
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 6649,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Wireless+Headphones',
        rating: 4.5,
        reviews: 125,
        stock: 15
      },
      {
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch with fitness tracking',
        price: 16599,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Smart+Watch',
        rating: 4.7,
        reviews: 89,
        stock: 10
      },
      {
        name: 'USB-C Cable',
        description: 'Durable USB-C charging cable (2m)',
        price: 1079,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x200?text=USB-C+Cable',
        rating: 4.3,
        reviews: 234,
        stock: 50
      },
      {
        name: 'Phone Stand',
        description: 'Adjustable phone stand for desk',
        price: 1659,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x200?text=Phone+Stand',
        rating: 4.4,
        reviews: 156,
        stock: 30
      },
      {
        name: 'Portable Charger',
        description: '20000mAh portable power bank',
        price: 2904,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Portable+Charger',
        rating: 4.6,
        reviews: 342,
        stock: 25
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable Bluetooth speaker with premium sound',
        price: 4999,
        category: categories[2]._id,
        image: 'https://via.placeholder.com/300x200?text=BT+Speaker',
        rating: 4.5,
        reviews: 210,
        stock: 20
      },
      {
        name: 'Screen Protector',
        description: 'Tempered glass screen protector for phones',
        price: 599,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x200?text=Screen+Protector',
        rating: 4.2,
        reviews: 456,
        stock: 100
      },
      {
        name: 'Phone Case',
        description: 'Durable protective phone case',
        price: 899,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x200?text=Phone+Case',
        rating: 4.3,
        reviews: 389,
        stock: 80
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision control',
        price: 2499,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Wireless+Mouse',
        rating: 4.4,
        reviews: 267,
        stock: 35
      },
      {
        name: 'USB Hub',
        description: '4-port USB 3.0 hub for multiple devices',
        price: 1999,
        category: categories[1]._id,
        image: 'https://via.placeholder.com/300x200?text=USB+Hub',
        rating: 4.3,
        reviews: 178,
        stock: 40
      },
      {
        name: 'Keyboard',
        description: 'Mechanical gaming keyboard with RGB lights',
        price: 7999,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Keyboard',
        rating: 4.6,
        reviews: 145,
        stock: 18
      },
      {
        name: 'Webcam',
        description: '1080p HD webcam for video calls',
        price: 3999,
        category: categories[0]._id,
        image: 'https://via.placeholder.com/300x200?text=Webcam',
        rating: 4.4,
        reviews: 198,
        stock: 22
      }
    ]);
    console.log('✓ Products seeded:', products.length);

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
