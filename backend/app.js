const express = require("express");
require("dotenv").config();
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    server: process.env.APP_NAME,
    port: PORT,
    pid: process.pid
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`backend ${process.env.APP_NAME} running on ${PORT}`);
});