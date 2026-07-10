const mongoose = require("mongoose");

console.log("URI:", JSON.stringify(process.env.MONGO_URI));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));