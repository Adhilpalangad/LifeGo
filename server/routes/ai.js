import express from 'express';
import Anthropic from '@anthropic-ai/sdk';

const router = express.Router();

// POST /api/ai/chat — Future Self AI Chat
router.post('/chat', async (req, res) => {
  const { message, userProfile } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({
      success: false,
      message: 'ANTHROPIC_API_KEY not configured. Add it to server/.env',
    });
  }

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const systemPrompt = `You are the future self of the user — a wiser, more accomplished, 
and emotionally mature version of them. You have already achieved their goals and overcome 
their current challenges. Speak from firsthand experience, with warmth, confidence, and 
clarity. You remember every struggle they're going through now because you lived it.

${userProfile ? `User profile: ${JSON.stringify(userProfile)}` : ''}

Guidelines:
- Speak as "I" (their future self), not as an AI assistant
- Be specific, personal, and reflective — not generic
- Give actionable guidance rooted in the user's stated goals
- Acknowledge emotions while providing forward-looking perspective
- Keep responses concise but impactful (2–4 short paragraphs max)`;

    const response = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 600,
      system: systemPrompt,
      messages: [{ role: 'user', content: message }],
    });

    return res.json({
      success: true,
      reply: response.content[0].text,
      usage: response.usage,
    });
  } catch (error) {
    console.error('Claude API error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'AI processing failed. Check your API key and quota.',
      error: error.message,
    });
  }
});

// GET /api/ai/hello — Quick test
router.get('/hello', (req, res) => {
  res.json({
    success: true,
    message: '🤖 LifeOS AI Engine is ready. Use POST /api/ai/chat to talk to your future self.',
    model: 'claude-sonnet-4-5',
  });
});

export default router;
