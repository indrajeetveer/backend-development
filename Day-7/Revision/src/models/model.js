const mongoose = require("mongoose");

const userInfo = new mongoose.Schema({
  name: String,
  age: Number,
  location: String,
});

const userModel = mongoose.model("UserData", userInfo);

module.exports = userModel;
