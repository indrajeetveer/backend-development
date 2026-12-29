const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Data Base is connected Succsefully");
  } catch (error) {
    console.error("The database connection failed",error.message);
  }
};

module.exports = connectToDatabase;
