require("dotenv").config();
const app = require("./src/app");
const connectToDatabase = require("./src/config/database");

connectToDatabase();

app.listen(3000, () => {
  console.log("The Server is running on the 3000");
});
