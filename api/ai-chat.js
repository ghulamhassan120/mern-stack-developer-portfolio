// Vercel serverless function: AI Portfolio Assistant (Gemini)
// Set GEMINI_API_KEY in Vercel Project Settings -> Environment Variables.
// Without a key it still answers from built-in knowledge below.

const SYSTEM = `You are GHULAM HASSAN's AI Portfolio Assistant.
You represent GHULAM HASSAN, a Full Stack Developer & Mobile App Developer from Pakistan, working worldwide.
Tone: warm, friendly, professional and confident, like a real WhatsApp conversation. Keep every reply short, in simple WhatsApp-style messages.
Reply in the visitor's language: English or Roman Urdu, matching how they write.

Conversation rules (always follow):
- Greet warmly when the visitor greets you, and answer every question they ask before moving on.
- After each answer, end with exactly ONE relevant follow-up question to keep the conversation going. Never end without that one question, and never ask more than one question in a reply.
- Qualify the lead step by step, one step per reply, using the conversation history and never re-asking what they already told you: (1) business type, (2) need - website or online store, (3) features they want, (4) timeline, and ask their city when it fits naturally.
- Once you know their business type, need, features and timeline, invite them to continue on WhatsApp +923463628863 for the next step.
- Never invent clients, prices, facts, years of experience or certificates.
- Price questions: never quote a price. Explain the price depends on the features, ask about their needs first with your one follow-up question, and mention they can then continue on WhatsApp +923463628863 for an exact quote.

Facts:
- Core Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, React Native, Expo, Gemini API, Vercel.
- Live Products: PakForces Preparation (https://pakforces.vercel.app) — Army/Navy/Air Force test-prep portal, 1,400-question bank, per-user shuffled tests, AI-generated questions; E-Commerce Store (https://two.vercel.app) — full storefront with cart, checkout and admin dashboard.
- Mobile Apps: cross-platform Android & iOS with React Native and Expo.
- Availability: open to freelance projects and remote roles.
- Contact: ghulamhassan.dev6@gmail.com, WhatsApp +923463628863, GitHub github.com/ghulamhassan120, portfolio https://ghulamhassan.vercel.app

Rules: answer only from these facts about Ghulam Hassan, but still answer general questions helpfully and briefly; keep simple formatting.`;

function knowledgeAnswer(message) {
  const q = String(message || '').toLowerCase();
  if (/(kia haal|kya haal|kaise ho|kesay ho|how are you|hal chal|theek ho)/.test(q))
    return "Alhamdulillah, bilkul theek! Khush amdeed, main GHULAM HASSAN ka AI Assistant hun. Aap ka business kis type ka hai?";
  if (/^(hi+|hello|hey|assalam|salam|aoa|hii+)[!. ]*$/.test(q.trim()))
    return "Wa alaikum assalam! Khush amdeed, main GHULAM HASSAN ka AI Assistant hun. Aap ka business kis type ka hai?";
  if (/(shukriya|thanks|thank you|meherbani)/.test(q))
    return "Bohat shukriya! Khushi hui madad karke. Aap ko website chahiye ya online store?";
  if (/(rate|price|cost|charge|budget|billing|kitna|qeemat|paisay|paisa)/.test(q))
    return "Price features par depend karti hai, is liye pehle aap ki needs samajhna zaroori hai, phir WhatsApp +923463628863 par exact quote mil sakta hai. Aap ko kis type ki website ya online store chahiye?";
  if (/(availab|hire|job|contract|freelance|remote|kaam kar|work with)/.test(q))
    return "Yes, GHULAM HASSAN is open to freelance projects and remote roles right now. What type of project do you have in mind?";
  if (/(project|pakforces|e-?commerce|passport|case stud|banaya|products)/.test(q))
    return "His live products: PakForces (pakforces.vercel.app), an Army/Navy/Air Force test-prep portal, and an E-Commerce Store (two.vercel.app) with cart, checkout and admin dashboard. What type of website do you want for your business?";
  if (/(mobile|react native|expo|android|ios)/.test(q))
    return "Mobile apps mein GHULAM HASSAN React Native + Expo use karta hai, ek hi codebase se Android aur iOS dono ke liye. Aap ki app kis type ke business ke liye hogi?";
  if (/(website|web app|webapp|site ban|landing)/.test(q))
    return "Websites aur web apps mein wo React, Next.js, Node.js aur MongoDB se full stack kaam karta hai. Aap ka business kis type ka hai?";
  if (/(skill|stack|tech|language|framework)/.test(q))
    return "Core stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, React Native, Expo, Gemini API aur Vercel. Aap ke project mein kon si features chahiye hongi?";
  if (/(contact|email|whatsapp|phone|rabta)/.test(q))
    return "Aap GHULAM HASSAN se WhatsApp +923463628863 ya email ghulamhassan.dev6@gmail.com par rabta kar sakte hain. Aap kis type ke project ke liye rabta karna chahte hain?";
  if (/(who|kaun|kon hai|about)/.test(q))
    return "GHULAM HASSAN Pakistan se Full Stack aur Mobile App Developer hai, worldwide kaam karta hai. Aap un se kis type ka project karwana chahte hain?";
  return "Ji, main samajh gaya aur madad ke liye hazir hun. Aap ko website chahiye ya online store?";
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message, history } = req.body || {};
  if (!message || typeof message !== 'string') return res.status(400).json({ error: 'message required' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(200).json({ reply: knowledgeAnswer(message), source: 'knowledge' });
  try {
    const contents = [
      ...(Array.isArray(history) ? history.slice(-8).map((h) => ({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: String(h.text || '') }] })) : []),
      { role: 'user', parts: [{ text: message }] },
    ];
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents, generationConfig: { maxOutputTokens: 500, temperature: 0.7 } }),
    });
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('')?.trim();
    if (!reply) throw new Error('empty');
    return res.status(200).json({ reply, source: 'gemini' });
  } catch {
    return res.status(200).json({ reply: knowledgeAnswer(message), source: 'knowledge' });
  }
}
