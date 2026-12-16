const app = require("./src/app");

const mongooes = require("mongoose");

function connectToDb() {
  mongooes
    .connect(
      "mongodb+srv://Indrajeet:qJUgauhX9CAmdCdY@cluster0.f6r4xel.mongodb.net/Day-6",
    )
    .then(() => {
      console.log("The database is connect");
    })
    .catch((err) => {
      console.log(err);
    });
}

connectToDb();

app.listen(3000, () => {
  console.log("The server is running ");
});
