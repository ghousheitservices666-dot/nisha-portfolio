const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  getAllProjects,
  getProjectBySlug,
  createProject,
} = require('../controllers/projects.controller');

const router = express.Router();

router.get('/', getAllProjects);
router.get('/:slug', getProjectBySlug);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('slug').trim().notEmpty().withMessage('Slug is required'),
    body('summary').trim().notEmpty().withMessage('Summary is required'),
    body('tech_stack').trim().notEmpty().withMessage('Tech stack is required'),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  createProject
);

module.exports = router;
