// routes/companyRoutes.js
import express from 'express';
import {
  getCompanyProfile,
  updateCompanyProfile,
  getCompanyInternships,
  getInternshipApplications,
  updateApplicationStatus,
  getInternshipApplicants,
  sendMessageToApplicant,
} from '../controller/companyContoller.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, authorizeRoles('company'));

router.get('/profile', getCompanyProfile);
router.put('/profile', updateCompanyProfile);



router.get("/internships/:id/applicants", protect, authorizeRoles("company"), getInternshipApplicants);

router.post("/applications/:applicationId/message", protect, authorizeRoles("company"), sendMessageToApplicant);

router.put("/applications/:id/status", updateApplicationStatus);


router.get('/internships', getCompanyInternships);
router.get('/internships/:id/applications', getInternshipApplications);
router.patch('/applications/:id/status', updateApplicationStatus);

export default router;
