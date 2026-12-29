const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("The database is running");
  } catch (error) {
    console.log("The database is not running ", error.message);
  }
};

module.exports = connectToDatabase;
