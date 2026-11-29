
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Orvion AI Server is running!");
});

app.post("/chat", async (req, res) => {
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + process.env.GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: req.body.message }]
          }]
        })
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error("AI request failed");

    res.json({
      reply: data.candidates[0].content.parts[0].text
    });
  } catch (error) {
    res.status(500).json({ error: "AI server error" });
  }
});

app.listen(process.env.PORT || 3000);
                         
