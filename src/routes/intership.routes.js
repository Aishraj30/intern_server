// routes/internshipRoutes.js
const express = require('express');
const {
  getAllInternships,
  createInternship,
  updateInternship,
  deleteInternship,
} = require('../controller/intershipController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Public
router.get('/', getAllInternships);

// Company (create/update/delete)
router.post('/', protect, authorizeRoles('company'), createInternship);
router.put('/:id', protect, authorizeRoles('company', 'admin'), updateInternship);
router.delete('/:id', protect, authorizeRoles('company', 'admin'), deleteInternship);

module.exports = router;
