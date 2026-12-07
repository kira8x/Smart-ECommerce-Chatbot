require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const chatRouter = require("./routes/chat.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "..", "frontend")));
app.use("/api/chat", chatRouter);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", project: "Smart E-Commerce Assistant" });
});

app.listen(PORT, () => {
  console.log(`Chatbot is running at http://localhost:${PORT}`);
});