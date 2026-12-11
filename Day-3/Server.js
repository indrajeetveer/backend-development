const express = require("express");

const app = express();
app.use(express.json());
const note = [];

app.post("/notes", (req, res) => {
  console.log(req.body);

  note.push(req.body);
  res.send("note created");
});

app.get("/notes", (req, res) => {
  res.send(note);
});

app.listen(3000, () => {
  console.log("Server on running on the port no 3000");
});
