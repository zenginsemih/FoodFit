const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FoodFit Backend is running!"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    project: "FoodFit",
    version: "1.0.0"
  });
});

app.get("/api/recipes", (req, res) => {
  res.json({
    success: true,
    message: "FoodFit tarif API hazır",
    recipes: []
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`FoodFit server running on port ${PORT}`);
});
