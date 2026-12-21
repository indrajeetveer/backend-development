const mongoose = require("mongoose");

const userDataSchema = new mongoose.Schema({
  imgurl: String,
  name: String,
  position: String,
  description: String,
  location: String,
  email: String,
  Projects: Number,
  followers: Number,
  Rating: Number,
});

const usermodel = mongoose.model("userData", userDataSchema);

module.exports = usermodel;
