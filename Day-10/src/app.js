const express = require("express");
const userModel = require("./model/userModel");

const app = express();
app.use(express.json());

module.exports = app;
