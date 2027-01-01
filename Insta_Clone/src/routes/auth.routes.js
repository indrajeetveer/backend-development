const express = require("express");
const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  try {
    const { userName, email, password, bio, profileImage } = req.body;

    // check all the data is there or not
    if (!userName || !email || !password || !bio || !profileImage) {
      return res.status(400).json({
        message: "The all field is required",
      });
    }

    // check the user name is unique or not

    const isUserName = await userModel.findOne({ userName });
    if (isUserName) {
      return res.status(401).json({
        message: "The userName is already Taken",
      });
    }

    // check the email is unique or not
    const userEmail = await userModel.findOne({ email });
    if (userEmail) {
      return res.status(401).json({
        message: "The email is already Taken",
      });
    }

    // code for any hash the password
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // actual data store logic
    const user = await userModel.create({
      userName,
      email,
      password: hash,
      bio,
      profileImage,
    });

    // generated the token
    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      process.env.JWT_TOKEN,
      { expiresIn: "7d" },
    );

    res.cookie("UserToken", token);

    res.status(201).json({
      message: "The user is Register Succsefully",
      user,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something Want to wrong",
    });
  }
});

module.exports = authRouter;
