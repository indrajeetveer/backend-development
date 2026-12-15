const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

// for store the data in the server side for that puropse the post is used
app.post("/notes", (req, res) => {
  console.log(req.body);
  notes.push(req.body);

  console.log(notes);
  res.send("note created");
});

//  get the data from the server
app.get("/notes", (req, res) => {
  res.send(notes);
});

// delete the notes

app.delete("/notes/:index", (req, res) => {
  // used (delete) for an delete an notes
  delete notes[req.params.index]; // req.params.index give the exact index that need to delete
  res.send("The notes deleted");
});

// edit the notes
// we need to update the description
app.patch("/notes/:index", (req, res) => {
  // (req.body contain the -> description)
  notes[req.params.index].description = req.body.description;
  notes[req.params.index].title = req.body.title;

  res.send("The data is modify sussefully");
});

module.exports = app;
