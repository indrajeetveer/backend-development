const express = require("express");

const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");

const authRouter = express.Router();

authRouter.post("/userRegister", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check all the filed is require
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "The Field is require",
      });
    }

    // condition for an not use the same email by another user

    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.status(409).json({
        message: "The email is already taken",
      });
    }

    // save all the recordes
    const userData = await userModel.create({
      name,
      email,
      password,
    });

    const token = jwt.sign(
      {
        id: userData._id,
        name: userData.name,
        email: userData.email,
        password: userData.password,
      },
      process.env.JWT_TOKEN,
    );

    res.cookie("JWT_TOKEN", token);

    res.status(201).json({
      message: "The user is register succsefully",
      userData,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "The user is not Register",
      error: error.message,
    });
  }
});

module.exports = authRouter;
