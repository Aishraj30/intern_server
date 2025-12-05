// routes/studentRoutes.js
import express from 'express';
import {
  getStudentProfile,
  updateStudentProfile,
  getStudentApplications,
  getStudentCertifications
} from '../controller/studentController.js';

import { downloadCertificate, getCertificates } from '../controller/applicationController.js';

import { applyForInternship } from "../controller/applicationController.js";
//import { getCertificates, downloadCertificate } from "../controller/certificateController.js";
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// All student routes require login & must be student
router.use(protect, authorizeRoles("student"));

router.get('/profile', getStudentProfile);
router.put('/profile', updateStudentProfile);

router.get('/applications', getStudentApplications);

// Internship Apply
router.post("/apply", applyForInternship);

// Student Certificates List
router.get("/certificates", getCertificates);

// PDF Download
router.get("/certificates/:id/download", downloadCertificate);


export default router;
