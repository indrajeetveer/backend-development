const express = require("express");
const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "The filed is require",
      });
    }

    // check the email is someone taken or not
    const isEmail = await userModel.findOne({ email });
    if (isEmail) {
      return res.status(409).json({
        message: "The email is already taken",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      name,
      email,
      password: hash,
    });

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_TOKEN,
      { expiresIn: "2d" },
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "The user is Created",
      user,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Somehng went to wrong",
      error: error.message,
    });
  }
});

// get the cookie for that API

authRouter.get("/get-me", async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(409).json({
        message: "The Token is not found",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_TOKEN);

    const user = await userModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({
        message: "The user is not found",
      });
    }

    res.status(200).json({
      message: "Get Data Succesfully",
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "The filed is reuired",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(409).json({
        message: "The email is not found",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(409).json({
        message: "The password is not match",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_TOKEN,
      { expiresIn: "2d" },
    );

    res.cookie("login_token", token);

    res.status(200).json({
      token,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something want wrong",
    });
  }
});
module.exports = authRouter;
