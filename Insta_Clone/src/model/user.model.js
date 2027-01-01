const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    require: [true, "The username is Require"],
    unique: [true, "The username is already taken"],
  },
  email: {
    type: String,
    require: [true, "The email is require"],
    unique: [true, "The email is already taken"],
    lowercase: true,
  },
  password: {
    type: String,
    require: [true, "The password is require"],
  },
  bio: String,
  profileImage: {
    type: String,
    default:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNjiNTEdgInCz6EmsrtaEDHJd94IH_16APFAA4mmwT9Q&s=10",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
