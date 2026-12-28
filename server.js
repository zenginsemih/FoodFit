
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    "https://zenginsemih.github.io"
  ]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FoodFit Backend aktif 🚀",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    project: "FoodFit"
  });
});

app.listen(PORT, () => {
  console.log(`FoodFit server running on port ${PORT}`);
});
