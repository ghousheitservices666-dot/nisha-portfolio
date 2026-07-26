const { pool } = require('../config/db');

// POST /api/contact - stores a message from the contact form
async function createMessage(req, res) {
  try {
    const { name, email, message } = req.body;

    const [result] = await pool.query(
      'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );

    res.status(201).json({ id: result.insertId, message: 'Message received' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save message' });
  }
}

// GET /api/contact - lists messages (protect this route with auth before deploying)
async function getAllMessages(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM messages ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load messages' });
  }
}

module.exports = { createMessage, getAllMessages };
