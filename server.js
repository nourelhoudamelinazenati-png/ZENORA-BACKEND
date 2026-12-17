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
    version: "2.0.0"
  });
});

// API STATUS
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    platform: "ZENORA",
    backend: "Running",
    services: [
      "ZENORA LEARN",
      "ZENORA MARKET",
      "ZENORA BUSINESS",
      "ZENORA AI"
    ]
  });
});

// ZENORA AI
app.post("/api/chat", async (req, res) => {
  try {
    const { message, mode } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please enter a message."
      });
    }

    res.status(503).json({
      success: false,
      platform: "ZENORA AI",
      message: "AI service is not configured yet.",
      received: message,
      mode: mode || "general"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Something went wrong."
    });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`ZENORA server running on port ${PORT}`);
});
