// routes/applicationRoutes.js
import express from 'express';
import { applyForInternship } from '../controller/applicationController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorizeRoles('student'), applyForInternship);

export default router;
