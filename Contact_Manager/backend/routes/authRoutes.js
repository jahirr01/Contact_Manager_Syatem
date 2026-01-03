const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authControllers');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })], register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], login);
router.get('/me', protect, getMe);

module.exports = router;
