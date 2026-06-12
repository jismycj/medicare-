const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const readline = require('readline');
const User = require('../models/User');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (prompt) =>
  new Promise((resolve) => {
    rl.question(prompt, resolve);
  });

async function createUserInteractive() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('\n✓ Connected to MongoDB');
    console.log('\n--- Create Your User Account ---\n');

    const name = await question('Full Name: ');
    const email = await question('Email: ');
    const password = await question('Password: ');

    // Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('\n✗ User with this email already exists!');
      await mongoose.disconnect();
      rl.close();
      process.exit(1);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      concerns: [],
      doctors: [],
      medicalShops: [],
      reminders: [],
      notifications: [],
    });

    await newUser.save();

    console.log('\n✓ Account created successfully!');
    console.log('\nYour Details:');
    console.log('  Name:', newUser.name);
    console.log('  Email:', newUser.email);
    console.log('  ID:', newUser._id);
    console.log('\nYou can now log in with your email and password!');

    await mongoose.disconnect();
    rl.close();
    process.exit(0);
  } catch (err) {
    console.error('\n✗ Error:', err.message);
    await mongoose.disconnect();
    rl.close();
    process.exit(1);
  }
}

createUserInteractive();
