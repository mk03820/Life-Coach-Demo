const express = require('express');
const db = require('../../database/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Get user profile
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM profiles WHERE user_id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
router.put('/', authenticateToken, async (req, res) => {
  const { age, weight, height, gender, goals, preferences } = req.body;

  try {
    const result = await db.query(
      `UPDATE profiles
       SET age = $1, weight = $2, height = $3, gender = $4, goals = $5,
           preferences = $6, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $7
       RETURNING *`,
      [age, weight, height, gender, goals, JSON.stringify(preferences || {}), req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      profile: result.rows[0]
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
