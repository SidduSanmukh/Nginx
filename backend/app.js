const express = require("express");
require("dotenv").config();
const router = require("./routes/test");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT;

app.use(cors());
app.use("/", router);

try {
  app.listen(PORT, err => {
    console.log(`backend is live on port : ${PORT}`);
  });
} catch {
  console.log(`error in server connection ${err}`);
}
