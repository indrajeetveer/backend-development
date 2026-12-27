const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trime: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trime: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: true,
  },
});

const userModel = mongoose.model("userInfo", userSchema);

module.exports = userModel;
