const express = require("express");
const userModel = require("../model/model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();

// User Registeration API uisng an Post method

authRouter.post("/UserRegister", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check all the filed is there or not

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "The Field is Required",
      });
    }

    // Check the email is already taken or not

    const isEmailUsed = await userModel.findOne({ email });
    if (isEmailUsed) {
      return res.status(409).json({
        message: "The eamil is already Taken by some one ",
      });
    }

    // apply the bcrypt to encryptd the password

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // actual data is store in the database with an encrypetd form

    const user = await userModel.create({
      name,
      email,
      password: hash,
    });

    // token Creation

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_TOKEN,
    );

    // token save in the cookie
    res.cookie("User_Token", token);

    res.status(201).json({
      message: "The User is Created Succsefully",
      user,
      token,
    });
  } catch (error) {
    console.error(error.message);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
});

authRouter.post("/UserLogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "The email is not found",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(409).json({
        message: "The password is not match ",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_TOKEN,
    );

    res.cookie("Login_Token", token);

    res.status(200).json({
      message: "The user login",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Something Want to wrong",
    });
  }
});

module.exports = authRouter;
