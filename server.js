require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

startServer();