const express = require("express");
const userModel = require("../model/userModel");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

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

    const isUserExist = await userModel.findOne({ email });

    if (isUserExist) {
      return res.status(409).json({
        message: "The email is alredy is taken",
      });
    }

    // the attacker are not need to see the password when the batabase is brige

    const hash = crypto.createHash("md5").update(password).digest("hex");

    // post all the data
    const userData = await userModel.create({
      name,
      email,
      password: hash,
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
authRouter.post("/protected", async (req, res) => {
  console.log(req.cookies);

  res.status(200).json({
    message: "This is an protected route",
  });
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // is email is valid or present in databse

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "The user Email is not found",
      });
    }

    const isPasswordMatch =
      user.password === crypto.createHash("md5").update(password).digest("hex");

    if (!isPasswordMatch) {
      return res.status(401).json({
        massage: "Invaild password",
      });
    }

    const token = jwt.sign(
      {
        email: user.email,
        password: user.password,
      },
      process.env.JWT_TOKEN,
    );

    res.cookie = ("jwt_Cookie_login", token);

    res.status(201).json({
      message: "The user is login",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something want to wrong",
    });
  }
});

module.exports = authRouter;
