
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

function adminOnly(req, res, next) {
  if (req.userId !== process.env.ADMIN_USER_ID) {
    return res.status(403).json({ error: "Admin only" });
  }
  next();
}

let events = [];

app.post("/event", auth, (req, res) => {
  events.push({ ...req.body, userId: req.userId });
  res.json({ success: true });
});

app.get("/metrics", auth, adminOnly, (req, res) => {
  res.json({ totalEvents: events.length });
});

app.post("/ai", auth, (req, res) => {
  res.json({ response: "AI placeholder response" });
});

app.listen(process.env.PORT || 4000);
