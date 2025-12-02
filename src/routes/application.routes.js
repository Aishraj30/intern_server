// routes/applicationRoutes.js
const express = require('express');
const { applyForInternship } = require('../controller/applicationController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, authorizeRoles('student'), applyForInternship);

module.exports = router;
