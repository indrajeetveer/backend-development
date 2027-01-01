const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register Controller
async function registerController(req, res) {
  try {
    const { userName, email, password, bio, profileImage } = req.body;

    const isUserAlreadyExist = await userModel.findOne({
      $or: [{ userName }, { email }],
    });

    if (isUserAlreadyExist) {
      const message =
        isUserAlreadyExist.email == email
          ? "The email is already exist"
          : "The username is already exist";
      return res.status(409).json({
        message,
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
        username: user.userName,
        email: user.email,
      },
      process.env.JWT_TOKEN,
      { expiresIn: "7d" },
    );

    res.cookie("UserToken", token);

    res.status(201).json({
      message: "The user is Register Succsefully",
      user: {
        userName: user.userName,
        email: user.email,
        bio: user.bio,
        profileImage: user.profileImage,
      },
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something Want to wrong",
    });
  }
}

// login contoller
async function loginController(req, res) {
  try {
    const { userName, email, password } = req.body;

    const user = await userModel.findOne({
      $or: [
        {
          userName: userName,
        },
        { email: email },
      ],
    });

    if (!user) {
      return res.status(409).json({
        message: "The user is not found",
      });
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    if (!comparePassword) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
      process.env.JWT_TOKEN,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("JWT_TOKEN", token);

    res.status(200).json({
      message: "The user is login",
      user: {
        userName: user.userName,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something want to wrong",
    });
  }
}

module.exports = {
  registerController,
  loginController,
};
