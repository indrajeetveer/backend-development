const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("The DataBase is Connected Succsefully");
  } catch (error) {
    console.log("DataBase connection is Failed", error.message);
  }
};

module.exports = connectToDatabase;
