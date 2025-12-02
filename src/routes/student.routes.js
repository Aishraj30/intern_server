// routes/studentRoutes.js
const express = require('express');
const {
  getStudentProfile,
  updateStudentProfile,
  getStudentApplications,
  getStudentCertifications,
} = require('../controller/studentController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorizeRoles('student'));

router.get('/profile', getStudentProfile);
router.put('/profile', updateStudentProfile);

router.get('/applications', getStudentApplications);
router.get('/certifications', getStudentCertifications);

module.exports = router;
