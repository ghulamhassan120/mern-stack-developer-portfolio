// Vercel serverless function: contact form receiver
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }
  console.log(`[Contact Submission] From: ${name} (${email})`);
  return res.json({
    success: true,
    message: 'Thank you for reaching out! GHULAM HASSAN has received your inquiry and will respond within 4-6 hours.',
    receivedAt: new Date().toISOString(),
  });
}
