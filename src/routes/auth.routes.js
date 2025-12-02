// routes/authRoutes.js
const express = require('express');
const {
  registerStudent,
  registerCompany,
  loginUser,
  forgotPassword,
  resetPassword,
} = require('../controller/authController');

const router = express.Router();

router.post('/register/student', registerStudent);
router.post('/register/company', registerCompany);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;
