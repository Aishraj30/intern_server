// routes/companyRoutes.js
const express = require('express');
const {
  getCompanyProfile,
  updateCompanyProfile,
  getCompanyInternships,
  getInternshipApplications,
  updateApplicationStatus,
} = require('../controller/companyContoller');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorizeRoles('company'));

router.get('/profile', getCompanyProfile);
router.put('/profile', updateCompanyProfile);

router.get('/internships', getCompanyInternships);
router.get('/internships/:id/applications', getInternshipApplications);
router.patch('/applications/:id/status', updateApplicationStatus);

module.exports = router;
