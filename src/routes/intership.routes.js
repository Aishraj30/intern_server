// routes/internshipRoutes.js
import express from 'express';
import {
  getAllInternships,
  createInternship,
  updateInternship,
  deleteInternship,
} from '../controller/intershipController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public
router.get('/', getAllInternships);

// Company (create/update/delete)
router.post('/', protect, authorizeRoles('company'), createInternship);
router.put('/:id', protect, authorizeRoles('company', 'admin'), updateInternship);
router.delete('/:id', protect, authorizeRoles('company', 'admin'), deleteInternship);

export default router;
