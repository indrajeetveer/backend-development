const app = require("./src/app");
require("dotenv").config();

const connectToDatabase = require("./src/config/database");
connectToDatabase();

app.listen(3000, () => {
  console.log("The server is running in the port 3000");
});
