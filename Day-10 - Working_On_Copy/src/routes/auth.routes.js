const express = require("express");
const userModel = require("../model/userModel");
const jwt = require("jsonwebtoken");

const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // to check all fileds data is there or not
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please Fill the all Field",
      });
    }

    // another user used the same email to login to prevent them

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "The email is alredy is taken",
      });
    }

    // post all the data
    const userData = await userModel.create({
      name,
      email,
      password,
    });

    const token = jwt.sign(
      {
        id: userData._id,
        email: userData.email,
      },
      process.env.JWT_TOKEN,
    );

    res.cookie("jwt_token", token);

    res.status(201).json({
      message: "The data is Store Succsefully",
      userData,
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
});

module.exports = authRouter;
