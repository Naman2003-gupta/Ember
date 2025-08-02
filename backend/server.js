// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/Auth.js";
import chatRoutes from "./routes/chat.js";
import moodRoutes from "./routes/moodRoutes.js";

dotenv.config();

const app = express();

// Enhanced CORS configuration
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173", 
      "http://127.0.0.1:5173",
      "http://localhost:3001",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
  })
);

// Handle preflight requests
app.options("*", cors());

app.use(express.json());

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/Ember-App";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

// Routes - Using imported modules
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/mood", moodRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("🧠 Healthbot Auth API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`🤖 DeepSeek API: ${process.env.DEEPSEEK_API_KEY ? "✅ Configured" : "❌ Not configured"}`);
  console.log(`🔑 API Key Preview: ${process.env.DEEPSEEK_API_KEY?.substring(0, 15)}...`);
  console.log(`🌐 CORS enabled for: http://localhost:5173`);
});