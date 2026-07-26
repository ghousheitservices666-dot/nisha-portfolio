const express = require('express');
const { body, validationResult } = require('express-validator');
const { createMessage, getAllMessages } = require('../controllers/contact.controller');

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('A valid email is required'),
    body('message').trim().isLength({ min: 5 }).withMessage('Message is too short'),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  createMessage
);

// In production, protect this with authentication before exposing it.
router.get('/', getAllMessages);

module.exports = router;
