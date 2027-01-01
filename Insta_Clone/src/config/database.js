const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("The database is connected");
  } catch (error) {
    console.log("The database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectToDatabase;
