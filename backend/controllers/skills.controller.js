const { pool } = require('../config/db');

// GET /api/skills - returns skills grouped by category
async function getAllSkills(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM skills ORDER BY category ASC, sort_order ASC, id ASC'
    );

    const grouped = rows.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json(grouped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load skills' });
  }
}

module.exports = { getAllSkills };
