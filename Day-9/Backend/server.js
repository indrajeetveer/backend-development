const app = require("./src/app");
const ConnectToDataBase = require("./src/confing/database");

ConnectToDataBase();

app.listen(5000, () => {
  console.log("The server is running");
});
