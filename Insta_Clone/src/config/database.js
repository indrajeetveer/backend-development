const mongoose = require("mongoose");

const connectToDatabase = () => {
  try {
    mongoose.connect(process.env.MONGO_URl);
    console.log("The database is connected");
  } catch (error) {
    console.log("The database is failed", error.message);
  }
};

module.exports = connectToDatabase;
