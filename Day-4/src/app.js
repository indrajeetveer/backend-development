const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

// for store the data in the server side for that puropse the post is used
app.post("/notes", (req, res) => {
  console.log(req.body);
  notes.push(req.body);

  console.log(notes);
  res.send("note Created");
});

//  get the data from the server
app.get("/notes", (req, res) => {
  res.send(notes);
});

// delete the notes
// request params
app.delete("/notes/:index", (req, res) => {
  console.log(req.params.index);
  console.log("the note Delete");
});

app.patch("/notes/:index", (req, res) => {
  notes[req.params.index].description = req.body.description;
   notes[req.params.index].title = req.body.title;

  res.send("Note updated successfully");
});

module.exports = app;
