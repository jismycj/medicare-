// MongoDB Setup and Connection Guide

// ============================================
// 1. ENVIRONMENT VARIABLES (.env)
// ============================================
PORT=5000
MONGO_URI=mongodb://localhost:27017/medicare
JWT_SECRET=medicare_secret

// For MongoDB Atlas (Cloud):
// MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/medicare?retryWrites=true&w=majority


// ============================================
// 2. MONGOOSE CONNECTION (Already in server.js)
// ============================================
const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✓ MongoDB Connected Successfully"))
  .catch((err) => console.error("✗ MongoDB Connection Error:", err.message));


// ============================================
// 3. DATABASE INITIALIZATION SCRIPT
// ============================================
// Save as: backend/scripts/initDb.js
// Run: node backend/scripts/initDb.js

const mongoose = require("mongoose");
const User = require("../models/User");
require("dotenv").config({ path: "../.env" });

async function initializeDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✓ Connected to MongoDB");

    // Create indexes for better query performance
    await User.collection.createIndex({ email: 1 });
    console.log("✓ Indexes created");

    // Optional: Add sample user
    const existingUser = await User.findOne({ email: "elder@example.com" });
    if (!existingUser) {
      const bcrypt = require("bcryptjs");
      const sampleUser = new User({
        name: "John Doe",
        email: "elder@example.com",
        password: await bcrypt.hash("password123", 10),
        concerns: ["High Blood Pressure", "Diabetes"],
        doctors: [
          {
            name: "Dr. Smith",
            phone: "+1-555-0101",
            specialty: "Cardiology",
          },
          {
            name: "Dr. Johnson",
            phone: "+1-555-0102",
            specialty: "Endocrinology",
          },
        ],
        medicalShops: [
          {
            name: "Main Pharmacy",
            phone: "+1-555-1001",
            address: "123 Main St, City Center",
          },
          {
            name: "24/7 Medical Store",
            phone: "+1-555-1002",
            address: "456 Oak Ave, Downtown",
          },
        ],
        reminders: [
          {
            title: "Blood Pressure Medication",
            medicine: "Lisinopril 10mg",
            date: "2026-06-12",
            time: "08:00",
            note: "Take with breakfast",
            taken: false,
          },
        ],
      });

      await sampleUser.save();
      console.log("✓ Sample user created");
    }

    console.log("✓ Database initialization complete");
    process.exit(0);
  } catch (err) {
    console.error("✗ Error:", err.message);
    process.exit(1);
  }
}

initializeDatabase();


// ============================================
// 4. COMMON MONGODB QUERIES
// ============================================

// INSERT (Create)
const user = new User({
  name: "Jane Doe",
  email: "jane@example.com",
  password: "hashed_password",
});
await user.save();

// FIND (Read - Single)
const user = await User.findById(userId);
const user = await User.findOne({ email: "jane@example.com" });

// FIND (Read - Multiple)
const allUsers = await User.find();
const elderlyUsers = await User.find({ concerns: { $exists: true } });

// UPDATE (Full)
const user = await User.findByIdAndUpdate(
  userId,
  { name: "Updated Name" },
  { new: true } // Returns updated document
);

// UPDATE (Partial - Push to Array)
await User.findByIdAndUpdate(
  userId,
  { 
    $push: { 
      reminders: {
        title: "New Reminder",
        medicine: "Aspirin",
        date: "2026-06-15",
        time: "09:00",
        taken: false,
      }
    }
  }
);

// UPDATE (Pull from Array - Remove item)
await User.findByIdAndUpdate(
  userId,
  { $pull: { reminders: { _id: reminderId } } }
);

// DELETE
await User.findByIdAndDelete(userId);
await User.deleteOne({ email: "jane@example.com" });

// COUNT
const totalUsers = await User.countDocuments();
const usersWithConcerns = await User.countDocuments({ concerns: { $exists: true, $ne: [] } });

// AGGREGATE (Complex Queries)
const stats = await User.aggregate([
  {
    $group: {
      _id: null,
      totalUsers: { $sum: 1 },
      usersWithReminders: {
        $sum: { $cond: [{ $gt: [{ $size: "$reminders" }, 0] }, 1, 0] }
      },
    },
  },
]);


// ============================================
// 5. MONGODB LOCAL SETUP
// ============================================

// Windows:
// 1. Download MongoDB Community: https://www.mongodb.com/try/download/community
// 2. Run installer and follow wizard
// 3. MongoDB runs on port 27017 by default

// Mac (with Homebrew):
// brew tap mongodb/brew
// brew install mongodb-community
// brew services start mongodb-community

// Linux (Ubuntu):
// sudo apt-get update
// sudo apt-get install -y mongodb

// Start MongoDB service:
// Windows: MongoDB runs as a service automatically
// Mac/Linux: sudo systemctl start mongod
//           or brew services start mongodb-community

// Verify connection:
// mongosh
// > show dbs
// > use medicare
// > db.users.find()


// ============================================
// 6. MONGODB ATLAS CLOUD SETUP
// ============================================

// 1. Go to https://www.mongodb.com/cloud/atlas
// 2. Create free account
// 3. Create new cluster
// 4. Get connection string from "Connect" button
// 5. Add username/password for database user
// 6. Use in .env:
//    MONGO_URI=mongodb+srv://user:password@cluster0.abc.mongodb.net/medicare?retryWrites=true&w=majority


// ============================================
// 7. BACKUP & RESTORE
// ============================================

// Backup database:
// mongodump --uri "mongodb://localhost:27017/medicare" --out ./backup

// Restore database:
// mongorestore --uri "mongodb://localhost:27017/medicare" ./backup/medicare
