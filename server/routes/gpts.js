const express = require('express');
const db = require('../../database/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Get all available GPTs
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM gpts ORDER BY name ASC'
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get GPTs error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single GPT
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM gpts WHERE id = $1',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'GPT not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get GPT error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
