const express = require("express");
const noteModel = require("./models/notes.models");
const { model } = require("mongoose");
const app = express();
app.use(express.json());

// Create an post request
app.post("/notes", async (req, res) => {
  const { title, description } = req.body;

  const notes = await noteModel.create({
    title,
    description,
  });

  res.status(201).json({
    message: "The note created succesfully",
    notes,
  });
});

// Get api

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Data is get succesfully",
    notes,
  });
});

// get perticuler data
app.get("/notesfind", async (req, res) => {
  const data = await noteModel.findOne({
    title: "JavaScript",
    description: "Learn Javascript anywere",
  });

  res.status(200).json({
    message: "The data is find",
    data,
  });
});

module.exports = app;
