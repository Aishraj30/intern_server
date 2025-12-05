// controllers/adminController.js
import asyncHandler from 'express-async-handler';
import User from '../models/user.model.js';
import StudentProfile from '../models/student.model.js';
import CompanyProfile from '../models/company.model.js';
import Internship from '../models/internship.model.js';
import Application from '../models/application.model.js';

// GET /api/admin/students
export const getAllStudents = asyncHandler(async (req, res) => {
  const users = await User.find({ role: 'student' }).select('-password');
  res.json(users);
});

// GET /api/admin/companies
export const getAllCompanies = asyncHandler(async (req, res) => {
  const users = await User.find({ role: 'company' }).select('-password');
  res.json(users);
});

// GET /api/admin/internships
export const getAllInternshipsAdmin = asyncHandler(async (req, res) => {
  const internships = await Internship.find().populate('company');
  res.json(internships);
});

// GET /api/admin/applications
export const getAllApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find()
    .populate('internship')
    .populate('student');
  res.json(applications);
});

// GET /api/admin/reports (simple summary)
export const getReports = asyncHandler(async (req, res) => {
  const studentCount = await User.countDocuments({ role: 'student' });
  const companyCount = await User.countDocuments({ role: 'company' });
  const internshipCount = await Internship.countDocuments();
  const applicationCount = await Application.countDocuments();

  res.json({
    studentCount,
    companyCount,
    internshipCount,
    applicationCount,
  });
});

// GET /api/admin/export-applications (basic JSON export)
export const exportApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find()
    .populate('internship')
    .populate('student');

  res.json({
    exportedAt: new Date(),
    total: applications.length,
    applications,
  });
});
