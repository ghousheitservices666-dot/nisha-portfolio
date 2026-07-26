const { pool } = require('../config/db');

// GET /api/projects
async function getAllProjects(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM projects ORDER BY featured DESC, sort_order ASC, id ASC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load projects' });
  }
}

// GET /api/projects/:slug
async function getProjectBySlug(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM projects WHERE slug = ?', [
      req.params.slug,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load project' });
  }
}

// POST /api/projects  (simple admin-only route - protect with auth before going live)
async function createProject(req, res) {
  try {
    const {
      title, slug, summary, description,
      tech_stack, repo_url, live_url, image_url,
      featured, sort_order,
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO projects
        (title, slug, summary, description, tech_stack, repo_url, live_url, image_url, featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, summary, description || null, tech_stack, repo_url || null,
       live_url || null, image_url || null, !!featured, sort_order || 0]
    );

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A project with that slug already exists' });
    }
    res.status(500).json({ error: 'Failed to create project' });
  }
}

module.exports = { getAllProjects, getProjectBySlug, createProject };
