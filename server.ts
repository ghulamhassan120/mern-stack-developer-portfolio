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
        reply: "Hello! I'm GHULAM HASSAN's AI Assistant. He is a Full Stack Developer & Mobile App Developer (React, Next.js, Node.js, MongoDB, React Native & Expo) from Pakistan, working worldwide. Ask me about his live products — PakForces, his e-commerce store and Passport Photo Maker — or his availability!"
      });
    }

    const systemInstruction = `You are GHULAM HASSAN's AI Portfolio Assistant.
You represent GHULAM HASSAN, a Full Stack Developer & Mobile App Developer from Pakistan, working worldwide.
Your tone is professional, confident, concise and friendly. Never invent facts, clients, years of experience or certificates.

GHULAM HASSAN's Highlights:
- **Core Stack**: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, React Native, Expo, Gemini API, Vercel.
- **Live Products**: PakForces Preparation (https://pakforces.vercel.app) — Army/Navy/Air Force test-prep portal with a 1,400-question bank, per-user shuffled tests and AI-generated questions; E-Commerce Store (https://e-cormarce-6x3m.vercel.app) — full stack store with Cloudinary uploads and JWT auth; Passport/CNIC Photo Maker — SaaS tool with AI background removal and print sheets.
- **Mobile Apps**: Cross-platform Android & iOS apps with React Native and Expo.
- **Availability**: Open to freelance projects and remote roles.
- **Contact**: Email ghulamhassan.dev6@gmail.com, WhatsApp +92 346 3628863, GitHub github.com/ghulamhassan120.

When users ask questions:
1. Give accurate answers based only on the facts above.
2. If they ask about hiring, offer a clear call-to-action to use the Contact form or WhatsApp.
3. Keep responses clean with markdown formatting (bolding, lists).`;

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

// GitHub Repositories Endpoint (real repos only, no invented stats)
app.get("/api/github-stats", (_req, res) => {
  return res.json({
    username: "ghulamhassan120",
    profileUrl: "https://github.com/ghulamhassan120",
    recentRepos: [
      { name: "Full-Stack-PakForces", language: "JavaScript", description: "PakForces Preparation — Army/Navy/Air Force test-prep portal with 1,400-question bank and Gemini AI panel.", repoUrl: "https://github.com/ghulamhassan120/Full-Stack-PakForces", liveUrl: "https://pakforces.vercel.app" },
      { name: "E-cormarce", language: "JavaScript", description: "Full stack e-commerce store with Cloudinary uploads and JWT auth.", repoUrl: "https://github.com/ghulamhassan120/E-cormarce", liveUrl: "https://e-cormarce-6x3m.vercel.app" },
      { name: "mern-stack-developer-portfolio", language: "TypeScript", description: "This portfolio website — React, TypeScript, Tailwind CSS.", repoUrl: "https://github.com/ghulamhassan120/mern-stack-developer-portfolio", liveUrl: "https://ghulamhassan.vercel.app" }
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
