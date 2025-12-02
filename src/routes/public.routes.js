const express = require('express');
const { getOpenInternships, getInternshipDetails } = require('../controller/publicControlller');

const router = express.Router();

// Publicly accessible internship listings
router.get('/internships', getOpenInternships);
router.get('/internships/:id', getInternshipDetails);

// Future public routes: /wbl-info, /offer-letter-info (static content)

module.exports = router;