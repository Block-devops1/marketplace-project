// server.js
const express = require("express");
const mongoose = require("mongoose");

// Initialize the Express application
const app = express();

// Middleware: This allows our server to read JSON data sent from the frontend
app.use(express.json());

// MongoDB Connection String
// This tells Mongoose to look for a local database named 'marketplace'
const mongoURI = "mongodb://127.0.0.1:27017/marketplace";

// Connect to the database
mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Successfully connected to MongoDB!"))
  .catch((err) => console.error("❌ Database connection error:", err));

// A simple test route to make sure our server is listening
app.get("/", (req, res) => {
  res.send("Welcome to the Marketplace API!");
});

// Define the port our server will run on (Port 5000 is standard for Node backends)
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
