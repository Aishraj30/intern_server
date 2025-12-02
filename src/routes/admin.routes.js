// routes/adminRoutes.js
const express = require('express');
const {
  getAllStudents,
  getAllCompanies,
  getAllInternshipsAdmin,
  getAllApplications,
  getReports,
  exportApplications,
} = require('../controller/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/students', getAllStudents);
router.get('/companies', getAllCompanies);
router.get('/internships', getAllInternshipsAdmin);
router.get('/applications', getAllApplications);
router.get('/reports', getReports);
router.get('/export-applications', exportApplications);

module.exports = router;
