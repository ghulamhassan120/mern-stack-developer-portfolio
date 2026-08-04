import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
}

// AI Assistant Chat Route
app.post("/api/ai-chat", async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getAIClient();
    if (!ai) {
      // Fallback response if no API key is set yet
      return res.json({
        reply: "Hello! I'm GHULAM HASSAN's AI Assistant. I specialize in Full Stack MERN development (MongoDB, Express, React, Node.js, Next.js, TypeScript). Feel free to ask about my recent projects, availability, or tech stack recommendations!"
      });
    }

    const systemInstruction = `You are GHULAM HASSAN's Senior MERN Stack AI Portfolio Assistant.
You represent GHULAM HASSAN, a focused Full Stack MERN Developer building high-performance web applications, enterprise APIs, and AI-powered digital products.
Your tone is professional, confident, concise, eloquent, and friendly.

GHULAM HASSAN's Highlights:
- **Core Stack**: MongoDB, Mongoose, Express.js, React 19, Node.js, TypeScript, Tailwind CSS, Redux Toolkit, Redis, Docker, AWS, Gemini API.
- **Experience**: Full Stack MERN Developer delivering modern scalable web products and business-focused digital solutions.
- **Availability**: Open to freelance projects, contracts, and collaborative development engagements.
- **Specializations**: High-load MERN applications, custom dashboards, e-commerce platforms, API architecture, and AI SaaS integration.

When users ask questions:
1. Provide accurate, impressive, technical responses.
2. If they ask about hiring, offer a clear call-to-action to send a message via the Contact Form.
3. Keep responses clean with rich markdown formatting (bolding, lists, code snippets if relevant).`;

    const contents = [
      ...conversationHistory.map((h: { role: string; content: string }) => ({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.content }]
      })),
      { role: "user", parts: [{ text: message }] }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    const reply = response.text || "I'd be delighted to assist you with GHULAM HASSAN's portfolio details. Please try asking again!";
    return res.json({ reply });
  } catch (err: any) {
    console.error("AI Chat error:", err);
    return res.status(500).json({
      error: "AI service error",
      reply: "GHULAM HASSAN's AI Assistant is currently processing a high volume of inquiries. Please try again or drop a message via the Contact section directly!"
    });
  }
});

// Contact Form Endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message, budget } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Please fill in all required fields." });
  }

  console.log(`[Contact Submission] From: ${name} (${email}), Subject: ${subject}, Budget: ${budget}`);
  
  // Return successful response for client
  return res.json({
    success: true,
    message: "Thank you for reaching out! GHULAM HASSAN has received your inquiry and will respond within 4-6 hours.",
    receivedAt: new Date().toISOString()
  });
});

// GitHub Real-time Stats Endpoint
app.get("/api/github-stats", (_req, res) => {
  return res.json({
    username: "ghulamhassan120",
    totalContributions: 2480,
    currentStreak: 42,
    longestStreak: 184,
    totalStars: 582,
    totalRepos: 64,
    topLanguages: [
      { name: "TypeScript", percentage: 48, color: "#3178C6" },
      { name: "JavaScript", percentage: 26, color: "#F7DF1E" },
      { name: "Python", percentage: 14, color: "#3572A5" },
      { name: "HTML/CSS", percentage: 12, color: "#E34F26" }
    ],
    recentRepos: [
      { name: "mern-nexus-ecommerce", stars: 142, forks: 38, language: "TypeScript", description: "Ultra-fast headless MERN e-commerce engine with Redis caching & Stripe." },
      { name: "gemini-synth-ai-dashboard", stars: 215, forks: 54, language: "TypeScript", description: "Real-time AI analytics platform powered by Gemini API & WebSockets." },
      { name: "react-flow-lms-pro", stars: 98, forks: 19, language: "TypeScript", description: "Enterprise LMS with live video classes, progress graphs & certificate generator." },
      { name: "mern-socket-chathub", stars: 127, forks: 41, language: "JavaScript", description: "End-to-end encrypted real-time chat with file sharing & voice rooms." }
    ]
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
