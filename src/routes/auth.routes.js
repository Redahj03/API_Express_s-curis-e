const express = require('express');
const { register, login, registerValidators, loginValidators } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/register', registerValidators, register);
router.post('/login', loginValidators, login);

module.exports = router;


