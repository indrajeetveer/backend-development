const mongoose = require("mongoose");

function connectToDataBase() {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("Database is connected");
    })
    .catch((error) => {
      console.log(error);
    });
}

module.exports = connectToDataBase;
