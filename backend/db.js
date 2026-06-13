const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");
await mongoose.connect(process.env.MONGO_URI, {
  family: 4
});

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("FULL ERROR:");
    console.log(error);

    process.exit(1);
  }
};

module.exports = connectDB;