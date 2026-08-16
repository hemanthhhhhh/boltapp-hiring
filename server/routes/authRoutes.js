const express = require('express');
const router = express.Router();
const {register, checkEmail, verifyCode} = require('../controllers/authController');

router.post('/register', register);
router.get('/check-email', checkEmail)
router.post('/verify-code', verifyCode)


module.exports = router;