const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

async function addUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('✓ Connected to MongoDB');

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'elder@example.com' });
    if (existingUser) {
      console.log('⚠ User already exists:', existingUser.email);
      await mongoose.disconnect();
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create new user with sample data
    const newUser = new User({
      name: 'John Doe',
      email: 'elder@example.com',
      password: hashedPassword,
      concerns: ['High Blood Pressure', 'Diabetes'],
      doctors: [
        {
          name: 'Dr. Smith',
          phone: '+1-555-0101',
          specialty: 'Cardiology',
        },
        {
          name: 'Dr. Johnson',
          phone: '+1-555-0102',
          specialty: 'Endocrinology',
        },
      ],
      medicalShops: [
        {
          name: 'Main Pharmacy',
          phone: '+1-555-1001',
          address: '123 Main St, City Center',
        },
        {
          name: '24/7 Medical Store',
          phone: '+1-555-1002',
          address: '456 Oak Ave, Downtown',
        },
      ],
      reminders: [
        {
          title: 'Blood Pressure Medication',
          medicine: 'Lisinopril 10mg',
          date: '2026-06-12',
          time: '08:00',
          note: 'Take with breakfast',
          taken: false,
        },
      ],
      notifications: [],
    });

    await newUser.save();
    console.log('✓ User created successfully!');
    console.log('  Email:', newUser.email);
    console.log('  Password: password123');
    console.log('  ID:', newUser._id);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('✗ Error:', err.message);
    process.exit(1);
  }
}

addUser();
