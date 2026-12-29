const app = require("./src/app");
const connectToDatabase = require("./src/config/database");

// database coonection call
connectToDatabase();

app.listen(3000, () => {
  console.log("The server is Start");
});
