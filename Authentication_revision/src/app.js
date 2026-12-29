const express = require("express");
const connectToDatabase = require("./config/database");
const authRouter = require("./routes/authRoute");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);

connectToDatabase();

module.exports = app;
