const express = require("express");
const app = express();

app.get("/api/test", (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.json({ message: "Render OK" });
});

app.listen(3000);
