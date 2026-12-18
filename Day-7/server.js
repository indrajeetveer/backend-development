require("dotenv").config();
const app = require("./src/app");
const connectToDataBase = require("./src/config/database");

connectToDataBase();

app.listen(3000, () => {
  console.log("The server is running in the port 3000");
});
