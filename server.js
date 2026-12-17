const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ZENORA HOME
app.get("/", (req, res) => {
  res.json({
    name: "ZENORA",
    message: "Welcome to ZENORA Backend!",
    status: "Online",
    version: "1.0.0"
  });
});

// API STATUS
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    platform: "ZENORA",
    backend: "Running"
  });
});

app.listen(PORT, () => {
  console.log(`ZENORA server running on port ${PORT}`);
});
