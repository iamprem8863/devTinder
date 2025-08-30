const express = require("express");
const app = express();

app.use("/login", (req, res) => {
  res.send("Listening on port 3015");
});

app.listen(3000, () => {
  console.log("Server is running on port 7777");
});
