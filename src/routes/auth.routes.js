// routes/authRoutes.js
import express from 'express';
import {
  registerStudent,
  registerCompany,
  loginUser,
  forgotPassword,
  resetPassword,
} from '../controller/authController.js';

const router = express.Router();

router.post('/register/student', registerStudent);
router.post('/register/company', registerCompany);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;
