const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, updateMe } = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

module.exports = router;
