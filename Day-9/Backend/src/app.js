const express = require("express");
require("dotenv").config();
const usermodel = require("./model/module");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("./public"));

// post api to stor the data into an databse
app.post("/api/userData", async (req, res) => {
  const {
    imgurl,
    name,
    position,
    description,
    location,
    email,
    Projects,
    followers,
    Rating,
  } = req.body;

  const userData = await usermodel.create({
    imgurl,
    name,
    position,
    description,
    location,
    email,
    Projects,
    followers,
    Rating,
  });

  res.status(201).json({
    message: "The data is store Succesfully",
    userData,
  });
});

// get api for an get the data from an database

app.get("/api/userData", async (req, res) => {
  const userData = await usermodel.find();
  res.status(200).json({
    message: "The data is recive",
    userData,
  });
});

// patch api  for an modification

app.patch("/api/userData/:id", async (req, res) => {
  const { location, email } = req.body;
  const { id } = req.params;

  const updateData = await usermodel.findByIdAndUpdate(
    id,
    {
      location,
      email,
    },
    { new: true },
  );

  res.status(200).json({
    message: "The userData is modify",
    updateData,
  });
});

// delete the post

app.delete("/api/userData/:id", async (req, res) => {
  const { id } = req.params;

  const deleteUser = await usermodel.findByIdAndDelete(id);

  res.status(200).json({
    message: "The user delete succefully",
    deleteUser,
  });
});

// uneversal router
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;
