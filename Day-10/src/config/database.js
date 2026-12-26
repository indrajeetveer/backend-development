const mongoose = require("mongoose");

const connectToDatabase = async () => {
  await mongoose
    .connect(process.env.MONGOOSE_URL)
    .then(() => {
      console.log("The database is connect");
    })
    .catch((error) => {
      console.log(error);
    });
};

module.exports = connectToDatabase;
