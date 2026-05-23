import bcrypt from "bcryptjs";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { requireAuth } from "./middleware/auth.js";
import { Campaign } from "./models/Campaign.js";
import { User } from "./models/User.js";
import * as geminiService from "./services/gemini.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ai_marketing_agent";
const jwtSecret = process.env.JWT_SECRET || "dev-only-secret";

process.env.JWT_SECRET = jwtSecret;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://127.0.0.1:5173" }));
app.use(express.json({ limit: "1mb" }));

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

function createToken(user) {
  return jwt.sign({ id: user._id.toString(), email: user.email, name: user.name }, jwtSecret, {
    expiresIn: "7d",
  });
}

function publicUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    geminiConfigured: geminiService.isGeminiConfigured(),
  });
});

// AI-powered email generation endpoint
app.post("/api/ai/generate-email", requireAuth, asyncRoute(async (req, res) => {
  const { lead, config } = req.body;

  if (!lead || !config) {
    return res.status(400).json({ message: "Lead and config are required." });
  }

  if (!geminiService.isGeminiConfigured()) {
    return res.status(503).json({ 
      message: "Gemini API not configured. Add GEMINI_API_KEY to .env file." 
    });
  }

  try {
    const email = await geminiService.generateEmail(lead, config);
    res.json({ email });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Failed to generate email with AI." });
  }
}));

// AI-powered proposal generation endpoint
app.post("/api/ai/generate-proposal", requireAuth, asyncRoute(async (req, res) => {
  const { lead, config } = req.body;

  if (!lead || !config) {
    return res.status(400).json({ message: "Lead and config are required." });
  }

  if (!geminiService.isGeminiConfigured()) {
    return res.status(503).json({ 
      message: "Gemini API not configured. Add GEMINI_API_KEY to .env file." 
    });
  }

  try {
    const proposal = await geminiService.generateProposal(lead, config);
    res.json({ proposal });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Failed to generate proposal with AI." });
  }
}));

// AI-powered lead insights endpoint
app.post("/api/ai/analyze-lead", requireAuth, asyncRoute(async (req, res) => {
  const { lead } = req.body;

  if (!lead) {
    return res.status(400).json({ message: "Lead is required." });
  }

  if (!geminiService.isGeminiConfigured()) {
    return res.status(503).json({ 
      message: "Gemini API not configured. Add GEMINI_API_KEY to .env file." 
    });
  }

  try {
    const insights = await geminiService.analyzeLeadInsights(lead);
    res.json({ insights });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Failed to analyze lead with AI." });
  }
}));

// AI-powered market opportunities endpoint
app.post("/api/ai/generate-markets", requireAuth, asyncRoute(async (req, res) => {
  const { industry, region } = req.body;

  if (!industry || !region) {
    return res.status(400).json({ message: "Industry and region are required." });
  }

  if (!geminiService.isGeminiConfigured()) {
    return res.status(503).json({ 
      message: "Gemini API not configured. Add GEMINI_API_KEY to .env file." 
    });
  }

  try {
    const markets = await geminiService.generateMarketOpportunities(industry, region);
    res.json({ markets });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Failed to generate markets with AI." });
  }
}));

app.post("/api/auth/signup", asyncRoute(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  // Check if MongoDB is connected
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: "Database unavailable. Please ensure MongoDB is running and try again."
    });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: "An account already exists for this email." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });

  res.status(201).json({ user: publicUser(user), token: createToken(user) });
}));

app.post("/api/auth/signin", asyncRoute(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  // Check if MongoDB is connected
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: "Database unavailable. Please ensure MongoDB is running and try again."
    });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!valid) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.json({ user: publicUser(user), token: createToken(user) });
}));

app.get("/api/campaigns", requireAuth, asyncRoute(async (req, res) => {
  // Check if MongoDB is connected
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: "Database connection unavailable. Please ensure MongoDB is running.",
      campaigns: []
    });
  }

  const campaigns = await Campaign.find({ user: req.user.id }).sort({ updatedAt: -1 }).limit(25);
  res.json({ campaigns });
}));

app.post("/api/campaigns", requireAuth, asyncRoute(async (req, res) => {
  const { name, config, markets, targetLeads, proposals, emails } = req.body;

  if (!config || !targetLeads || !emails) {
    return res.status(400).json({ message: "Campaign config, target leads, and emails are required." });
  }

  // Check if MongoDB is connected
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      message: "Database connection unavailable. Campaign saved locally only."
    });
  }

  const campaign = await Campaign.create({
    user: req.user.id,
    name: name || `${config.industry} campaign`,
    config,
    markets,
    targetLeads,
    proposals,
    emails,
  });

  res.status(201).json({ campaign });
}));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Server error. Please try again." });
});

// Start server first, then connect to MongoDB
app.listen(port, () => {
  console.log(`API running on http://127.0.0.1:${port}`);
});

// Connect to MongoDB (non-blocking)
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection failed - app will run with limited functionality");
    console.error(error.message);
    console.error("To enable full features, please start MongoDB:");
    console.error("  - Windows: Start MongoDB service");
    console.error("  - Mac: brew services start mongodb-community");
    console.error("  - Linux: sudo systemctl start mongod");
  });
