const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

// for the post the data in the server
app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.status(201).json({
    message: "The resource is Created",
  });
  console.log(notes);
  res.send("The data is post Susssefully");
});

// for get the data
app.get("/notes", (req, res) => {
  res.status(200).json({
    notes: notes
  });
});

// delete the data

app.delete("/notes/:index", (req, res) => {
  delete notes[req.params.index];
  res.status(204).json({
    message: "The data is deleted",
  });
});

// modify the record

app.put("/notes/:index", (req, res) => {
  notes[req.params.index].Subject = req.body.Subject;
  notes[req.params.index].Des = req.body.Des;
  res.status(200).json({
    message: 'The data is update properly"',
  });
});
module.exports = app;
