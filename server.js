const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// ZENORA HOME
app.get("/", (req, res) => {
  res.json({
    name: "ZENORA",
    message: "Welcome to ZENORA Backend!",
    status: "Online",
    version: "3.0.0"
  });
});

// API STATUS
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    platform: "ZENORA",
    backend: "Running",
    AI: process.env.GEMINI_API_KEY ? "Configured" : "Not configured",
    services: [
      "ZENORA LEARN",
      "ZENORA MARKET",
      "ZENORA BUSINESS",
      "ZENORA AI"
    ]
  });
});

// ZENORA REAL AI
app.post("/api/chat", async (req, res) => {
  try {
    const { message, mode } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please enter a message."
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        success: false,
        error: "Message is too long."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        success: false,
        error: "AI service is not configured."
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are ZENORA AI, a helpful multilingual assistant.
              Help users with learning, languages, business and creativity.
              Respond in the same language as the user.
              Mode: ${mode || "general"}.
              Be clear, friendly and accurate.`
            }]
          },
          contents: [{
            parts: [{
              text: message.trim()
            }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data.error?.message);

      return res.status(response.status).json({
        success: false,
        error: "AI service temporarily unavailable."
      });
    }

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("")
        .trim();

    if (!answer) {
      return res.status(502).json({
        success: false,
        error: "AI returned an empty response."
      });
    }

    res.json({
      success: true,
      platform: "ZENORA AI",
      answer: answer,
      mode: mode || "general"
    });

  } catch (error) {
    console.error("ZENORA AI error:", error.message);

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
