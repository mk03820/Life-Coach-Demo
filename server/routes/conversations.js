const express = require('express');
const db = require('../../database/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Get all conversations for a user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT c.*, g.name as gpt_name, g.category
       FROM conversations c
       JOIN gpts g ON c.gpt_id = g.id
       WHERE c.user_id = $1
       ORDER BY c.updated_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single conversation with messages
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const conversationResult = await db.query(
      `SELECT c.*, g.name as gpt_name, g.gpt_id
       FROM conversations c
       JOIN gpts g ON c.gpt_id = g.id
       WHERE c.id = $1 AND c.user_id = $2`,
      [req.params.id, req.user.id]
    );

    if (conversationResult.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const messagesResult = await db.query(
      'SELECT * FROM messages WHERE conversation_id = $1 ORDER BY timestamp ASC',
      [req.params.id]
    );

    res.json({
      conversation: conversationResult.rows[0],
      messages: messagesResult.rows
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create new conversation
router.post('/', authenticateToken, async (req, res) => {
  const { gpt_id, title } = req.body;

  if (!gpt_id) {
    return res.status(400).json({ error: 'GPT ID is required' });
  }

  try {
    const result = await db.query(
      'INSERT INTO conversations (user_id, gpt_id, title) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, gpt_id, title || 'New Conversation']
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete conversation
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'DELETE FROM conversations WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    res.json({ message: 'Conversation deleted successfully' });
  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
