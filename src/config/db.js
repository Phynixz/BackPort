const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mogodb connected");
  } catch (err) {
    console.log("mongoose connection failed", err);
  }
};

module.exports = connectDB;
