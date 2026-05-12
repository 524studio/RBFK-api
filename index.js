const express = require("express");
const app = express();

app.get("/api/test", (req, res) => {
  res.json({ message: "Render OK" });
});

app.listen(3000);
