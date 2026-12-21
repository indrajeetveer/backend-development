const mongoose = require("mongoose");

function ConnectToDataBase() {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("The database connected");
    })
    .catch((error) => {
      console.log(error);
    });
}

module.exports = ConnectToDataBase;
