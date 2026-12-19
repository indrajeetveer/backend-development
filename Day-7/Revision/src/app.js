const express = require("express");
const userModel = require("./models/model");

const app = express();

app.use(express.json());

// save the data into the mongoDB
app.post("/userinfo", async (req, res) => {
  const { name, age, location } = req.body;

  const userDataModle = await userModel.create({
    name,
    age,
    location,
  });

  res.status(201).json({
    message: "The userData is created",
    userDataModle,
  });
});

// for an get the data from an database

app.get("/userinfo", async (req, res) => {
  const getdata = await userModel.find();

  res.status(200).json({
    message: "The data is recive",
    getdata,
  });
});

// find the specific record

app.get("/singleuserinfo", async (req, res) => {
  const finddata = await userModel.find({
    name: "Indrajeet",
    age: 23,
    location: "Ghansoli",
  });

  res.status(200).json({
    message: "User record is get",
    finddata,
  });
});

module.exports = app;
