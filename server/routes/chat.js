const express = require('express');
const OpenAI = require('openai');
const db = require('../../database/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Send message and get response
router.post('/', authenticateToken, async (req, res) => {
  const { conversation_id, message } = req.body;

  if (!conversation_id || !message) {
    return res.status(400).json({ error: 'Conversation ID and message are required' });
  }

  try {
    // Verify conversation belongs to user
    const conversationResult = await db.query(
      `SELECT c.*, g.gpt_id, g.name as gpt_name
       FROM conversations c
       JOIN gpts g ON c.gpt_id = g.id
       WHERE c.id = $1 AND c.user_id = $2`,
      [conversation_id, req.user.id]
    );

    if (conversationResult.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const conversation = conversationResult.rows[0];

    // Get user profile for context
    const profileResult = await db.query(
      'SELECT * FROM profiles WHERE user_id = $1',
      [req.user.id]
    );
    const profile = profileResult.rows[0];

    // Get conversation history
    const historyResult = await db.query(
      'SELECT role, content FROM messages WHERE conversation_id = $1 ORDER BY timestamp ASC',
      [conversation_id]
    );

    // Save user message
    await db.query(
      'INSERT INTO messages (conversation_id, role, content) VALUES ($1, $2, $3)',
      [conversation_id, 'user', message]
    );

    // Build context from user profile
    const profileContext = buildProfileContext(profile);

    // Prepare messages for OpenAI
    const messages = [
      {
        role: 'system',
        content: `You are a ${conversation.gpt_name}. Here is the user's profile information to personalize your advice:\n${profileContext}`
      },
      ...historyResult.rows.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user',
        content: message
      }
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000
    });

    const assistantMessage = completion.choices[0].message.content;

    // Save assistant response
    await db.query(
      'INSERT INTO messages (conversation_id, role, content) VALUES ($1, $2, $3)',
      [conversation_id, 'assistant', assistantMessage]
    );

    // Update conversation timestamp
    await db.query(
      'UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [conversation_id]
    );

    res.json({
      message: assistantMessage,
      usage: completion.usage
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Server error during chat' });
  }
});

// Helper function to build profile context
function buildProfileContext(profile) {
  const parts = [];

  if (profile.age) parts.push(`Age: ${profile.age}`);
  if (profile.weight) parts.push(`Weight: ${profile.weight} lbs`);
  if (profile.height) parts.push(`Height: ${profile.height} inches`);
  if (profile.gender) parts.push(`Gender: ${profile.gender}`);
  if (profile.goals) parts.push(`Goals: ${profile.goals}`);

  if (profile.preferences && typeof profile.preferences === 'object') {
    const prefs = Object.entries(profile.preferences)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ');
    if (prefs) parts.push(`Preferences: ${prefs}`);
  }

  return parts.length > 0 ? parts.join('\n') : 'No profile information available.';
}

module.exports = router;
