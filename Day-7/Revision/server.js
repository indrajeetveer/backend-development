const app = require("./src/app");
const connectToDataBase = require("./src/config/database");
require("dotenv").config();

connectToDataBase();
app.listen(3000, () => {
  console.log("The Server run on the port 3000");
});
