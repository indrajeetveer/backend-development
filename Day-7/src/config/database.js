const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(
      "mongodb+srv://indrajeet:XVTyC1YjfY6XIJkY@cluster0.otmhl2n.mongodb.net/Day-7",
    )
    .then(() => {
      console.log("The database is connect");
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = connectToDb;
