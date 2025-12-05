// routes/homeRoutes.js
import express from 'express';
import {
  getInternshipsPreview,
  getNotifications,
  getWBLPrograms,
  getOfferLetterInfo,
} from '../controller/homeController.js';

const router = express.Router();

// Public endpoints
router.get('/internships-preview', getInternshipsPreview);
router.get('/notifications', getNotifications);
router.get('/wbl-programs', getWBLPrograms);
router.get('/offer-letter-info', getOfferLetterInfo);

export default router;
