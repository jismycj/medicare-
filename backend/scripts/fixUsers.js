const mongoose = require('mongoose');
const User = require('../models/User');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('Connected to MongoDB');

    const filter = {
      $or: [
        { reminders: { $exists: false } },
        { notifications: { $exists: false } },
        { doctors: { $exists: false } },
        { medicalShops: { $exists: false } },
        { concerns: { $exists: false } },
      ],
    };

    const update = {
      $set: {
        reminders: [],
        notifications: [],
        doctors: [],
        medicalShops: [],
        concerns: [],
      },
    };

    const result = await User.updateMany(filter, update);
    console.log('Matched:', result.matchedCount || result.n || 0);
    console.log('Modified:', result.modifiedCount || result.nModified || 0);

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(1);
  }
}

run();
