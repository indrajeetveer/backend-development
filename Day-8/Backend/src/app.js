const express = require("express");
const notesModel = require("./model/notes.model");
const { get } = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("./public"));

// store the user data in an database
app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;

  const data = await notesModel.create({
    title,
    description,
  });

  res.status(201).json({
    message: "The data is store",
    data,
  });
});

// get the data from an MondoDB database

app.get("/api/notes", async (req, res) => {
  const getdata = await notesModel.find();

  res.status(200).json({
    message: "The data is get succsefully",
    getdata,
  });
});

// Delete the notes

app.delete("/api/notes/:id", async (req, res) => {
  const id = req.params.id;

  const data = await notesModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "The data is deleted",
    data,
  });
});

// patch update the desription

app.patch("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  const updateData = await notesModel.findByIdAndUpdate(id, {
    title,
    description,
  });

  if (!updateData) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.status(200).json({
    message: "The notes description is update",
    updateData,
  });
});

// wildcard api
// console.log(__dirname);
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;
