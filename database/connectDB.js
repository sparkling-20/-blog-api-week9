
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongoDB connected successfully");
  } catch (error) {
    console.error("DB connection failed");
    process.exit(1);
  }
};

module.exports = connectDB;
