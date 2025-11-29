import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory store: { ownerId: [ { text, time } ] }
const messages = {};

app.use(cors());
app.use(express.json());

// Serve static files (frontend) from "public" folder
app.use(express.static("public"));

// Send anonymous message to an owner
app.post("/api/messages/:ownerId", (req, res) => {
  const { ownerId } = req.params;
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Message text is required" });
  }

  if (!messages[ownerId]) {
    messages[ownerId] = [];
  }

  messages[ownerId].push({
    text: text.trim(),
    time: new Date().toISOString()
  });

  return res.json({ success: true });
});

// Get all messages for an owner
app.get("/api/messages/:ownerId", (req, res) => {
  const { ownerId } = req.params;
  const ownerMessages = messages[ownerId] || [];
  return res.json({ messages: ownerMessages });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});