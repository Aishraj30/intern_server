// routes/homeRoutes.js
const express = require('express');
const {
  getInternshipsPreview,
  getNotifications,
  getWBLPrograms,
  getOfferLetterInfo,
} = require('../controller/homeController');

const router = express.Router();

// Public endpoints
router.get('/internships-preview', getInternshipsPreview);
router.get('/notifications', getNotifications);
router.get('/wbl-programs', getWBLPrograms);
router.get('/offer-letter-info', getOfferLetterInfo);

module.exports = router;
