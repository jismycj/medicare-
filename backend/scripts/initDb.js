const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const User = require("../models/User");

async function initializeDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✓ Connected to MongoDB");

    // Create indexes for better query performance
    await User.collection.createIndex({ email: 1 }, { unique: true });
    console.log("✓ Database indexes created");

    // Check if sample user already exists
    const existingUser = await User.findOne({ email: "elder@example.com" });
    
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash("password123", 10);
      
      const sampleUser = new User({
        name: "John Doe",
        email: "elder@example.com",
        password: hashedPassword,
        concerns: ["High Blood Pressure", "Diabetes", "Arthritis"],
        doctors: [
          {
            name: "Dr. Sarah Smith",
            phone: "+1-555-0101",
            specialty: "Cardiology",
          },
          {
            name: "Dr. Robert Johnson",
            phone: "+1-555-0102",
            specialty: "Endocrinology",
          },
        ],
        medicalShops: [
          {
            name: "Main Pharmacy Plus",
            phone: "+1-555-1001",
            address: "123 Main Street, City Center",
          },
          {
            name: "24/7 Medical Store",
            phone: "+1-555-1002",
            address: "456 Oak Avenue, Downtown",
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
          {
            title: "Diabetes Medication",
            medicine: "Metformin 500mg",
            date: "2026-06-12",
            time: "12:00",
            note: "Take with lunch",
            taken: false,
          },
          {
            title: "Pain Relief",
            medicine: "Ibuprofen 400mg",
            date: "2026-06-12",
            time: "18:00",
            note: "Take with dinner if needed",
            taken: false,
          },
        ],
        notifications: [
          {
            message: "Welcome to MediCare Reminder! Your profile has been set up.",
            date: new Date().toISOString(),
            isRead: false,
          },
        ],
      });

      await sampleUser.save();
      console.log("✓ Sample user created successfully");
      console.log("  Email: elder@example.com");
      console.log("  Password: password123");
    } else {
      console.log("✓ Sample user already exists");
    }

    console.log("\n✓ Database initialization complete!");
    console.log("\nYou can now:");
    console.log("1. Start the backend: npm run dev:backend");
    console.log("2. Start the frontend: npm run dev:frontend");
    console.log("3. Login with: elder@example.com / password123");

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("✗ Initialization Error:", err.message);
    process.exit(1);
  }
}

initializeDatabase();
