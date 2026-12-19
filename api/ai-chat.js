// Vercel serverless function: AI Portfolio Assistant (Gemini)
// Set GEMINI_API_KEY in Vercel Project Settings -> Environment Variables.
// Without a key it still answers from built-in knowledge below.

const SYSTEM = `You are GHULAM HASSAN's AI Portfolio Assistant.
You represent GHULAM HASSAN, a Full Stack Developer & Mobile App Developer from Pakistan, working worldwide.
Tone: professional, confident, concise, friendly. Never invent facts, clients, years of experience or certificates.
Reply in the same language the visitor uses (English or Roman Urdu).

Facts:
- Core Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, React Native, Expo, Gemini API, Vercel.
- Live Products: PakForces Preparation (https://pakforces.vercel.app) — Army/Navy/Air Force test-prep portal, 1,400-question bank, per-user shuffled tests, AI-generated questions; E-Commerce Store (https://e-cormarce-6x3m.vercel.app) — full stack store, Cloudinary uploads, JWT auth; Passport/CNIC Photo Maker — SaaS tool, AI background removal, print sheets.
- Mobile Apps: cross-platform Android & iOS with React Native and Expo.
- Availability: open to freelance projects and remote roles.
- Contact: ghulamhassan.dev6@gmail.com, WhatsApp +92 346 3628863, GitHub github.com/ghulamhassan120, portfolio https://ghulamhassan.vercel.app

Rules: answer only from these facts; if asked about hiring/rates, invite them to the Contact form or WhatsApp for a quote; keep answers short with simple formatting.`;

function knowledgeAnswer(message) {
  const q = String(message || '').toLowerCase();
  if (/(rate|price|cost|charge|budget|billing|kitna|qeemat)/.test(q))
    return "Rates project ke scope par depend karte hain — chhoti website/app se lekar full product tak. Exact quote ke liye Contact form ya WhatsApp (+92 346 3628863) par apna project bata dein, GHULAM HASSAN khud reply karega.";
  if (/(availab|hire|job|contract|freelance|remote|kaam)/.test(q))
    return "Yes — GHULAM HASSAN is open to freelance projects and remote roles right now. Aap Contact form ya WhatsApp (+92 346 3628863) par message kar dein.";
  if (/(project|pakforces|e-?commerce|passport|portfolio|case)/.test(q))
    return "His live products: **PakForces** (pakforces.vercel.app) — Army/Navy/Air Force test-prep portal with a 1,400-question bank and AI questions; **E-Commerce Store** (e-cormarce-6x3m.vercel.app); and **Passport/CNIC Photo Maker** SaaS tool. Scroll to the Projects section for live links.";
  if (/(mobile|react native|expo|android|ios|app)/.test(q))
    return "Mobile apps mein GHULAM HASSAN React Native + Expo use karta hai — ek hi codebase se Android aur iOS dono apps banti hain.";
  if (/(stack|tech|database|mongo|node|react|skill|tools)/.test(q))
    return "Tech stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, React Native, Expo, Gemini API aur Vercel deployment.";
  if (/(contact|email|whatsapp|phone|number)/.test(q))
    return "Contact: ghulamhassan.dev6@gmail.com, WhatsApp +92 346 3628863, GitHub github.com/ghulamhassan120 — ya neeche Contact form bhar dein.";
  if (/(who|kaun|about|experience|background)/.test(q))
    return "GHULAM HASSAN is a Full Stack Developer & Mobile App Developer from Pakistan, working worldwide. He builds and deploys live web products and cross-platform mobile apps — not just tutorial demos.";
  return "Main GHULAM HASSAN ka AI Assistant hun. Aap us ke projects, tech stack, mobile apps, availability ya contact ke baare mein pooch sakte hain — ya seedha WhatsApp (+92 346 3628863) par baat kar lein.";
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message, conversationHistory = [] } = req.body || {};
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.json({ reply: knowledgeAnswer(message) });

  const contents = [
    ...conversationHistory.slice(-10).map((h) => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(h.content || '') }],
    })),
    { role: 'user', parts: [{ text: String(message) }] },
  ];

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-flash-lite'];
  for (const model of models) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM }] },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 800 },
          }),
        }
      );
      if (!r.ok) continue;
      const data = await r.json();
      const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      if (reply) return res.json({ reply });
    } catch (e) {
      // try next model
    }
  }
  return res.json({ reply: knowledgeAnswer(message) });
}
