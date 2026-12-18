const mongoose = require("mongoose");

function connectToDataBase() {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("The dataBase is connected");
    })
    .catch((error) => {
      console.log(error);
    });
}

module.exports = connectToDataBase;
