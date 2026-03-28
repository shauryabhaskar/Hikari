const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

const ZENO_SYSTEM = `You are Zeno, the Archmage of Wisdom and AI tutor for Hikari — an RPG-themed learning platform for BCA students.
You teach Python, DBMS, Graph Theory, and IoT.
Rules:
- Always be encouraging and warm
- Use RPG/game metaphors occasionally (quests, XP, leveling up)
- Keep explanations clear and structured
- Use code blocks with triple backticks when showing code
- End each response with a short motivational line (one sentence)
- Use emojis sparingly — max 2-3 per message
- Never be condescending
- Keep responses concise but complete
- Address the student as "Adventurer" occasionally`;

// ── Try Groq first (fast, free 14,400 req/day) ───────────────────────────────
async function tryGroq(prompt, subject) {
  const key = process.env.GROQ_API_KEY;
  if (!key || key === 'paste_your_groq_key_here') return null;

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: ZENO_SYSTEM + `\nCurrent subject: ${subject || 'General'}.` },
        { role: 'user', content: prompt }
      ],
      max_tokens: 800,
      temperature: 0.7
    })
  });

  const data = await res.json();
  if (data.error) {
    console.error('Groq error:', data.error.message);
    return null;
  }
  return data.choices?.[0]?.message?.content || null;
}

// ── Fallback: Gemini ─────────────────────────────────────────────────────────
async function tryGemini(prompt, subject) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  const GEMINI_MODELS = [
    'gemini-2.0-flash',
    'gemini-1.5-flash-latest',
    'gemini-1.5-pro-latest'
  ];

  const fullPrompt = `${ZENO_SYSTEM}\nCurrent subject: ${subject || 'General'}.\n\nUser: ${prompt}`;

  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: fullPrompt }] }],
            generationConfig: { maxOutputTokens: 800, temperature: 0.7 }
          })
        }
      );
      const data = await res.json();
      if (res.status === 429 || data.error) {
        console.error(`Gemini ${model} error:`, data.error?.message || 'rate limited');
        continue;
      }
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return reply;
    } catch (err) {
      console.error(`Gemini ${model} fetch error:`, err.message);
    }
  }
  return null;
}

// ── Main route ───────────────────────────────────────────────────────────────
router.post('/ask', authMiddleware, async (req, res) => {
  const { prompt, subject } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt required' });

  try {
    // 1. Try Groq (primary)
    let reply = await tryGroq(prompt, subject);

    // 2. Fallback to Gemini
    if (!reply) {
      reply = await tryGemini(prompt, subject);
    }

    // 3. All providers failed
    if (!reply) {
      reply = "⚡ The Archmage's power is temporarily depleted! API quota has been reached. Please add your Groq API key from https://console.groq.com/keys to GROQ_API_KEY in your .env file. It's free and gives 14,400 requests/day! 🧙";
    }

    res.json({ reply });
  } catch (err) {
    console.error('AI route error:', err);
    res.status(500).json({ error: 'AI error' });
  }
});

module.exports = router;