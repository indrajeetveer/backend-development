const express = require("express");
require("dotenv").config();
const authRouter = require("./routes/authRoute");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());

//used the authRouet API

app.use("/api/auth", authRouter);

module.exports = app;
