// controllers/adminController.js
const asyncHandler = require('express-async-handler');
const User = require('../models/user.model');
const StudentProfile = require('../models/student.model');
const CompanyProfile = require('../models/company.model');
const Internship = require('../models/internship.model');
const Application = require('../models/application.model');

// GET /api/admin/students
const getAllStudents = asyncHandler(async (req, res) => {
  const users = await User.find({ role: 'student' }).select('-password');
  res.json(users);
});

// GET /api/admin/companies
const getAllCompanies = asyncHandler(async (req, res) => {
  const users = await User.find({ role: 'company' }).select('-password');
  res.json(users);
});

// GET /api/admin/internships
const getAllInternshipsAdmin = asyncHandler(async (req, res) => {
  const internships = await Internship.find().populate('company');
  res.json(internships);
});

// GET /api/admin/applications
const getAllApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find()
    .populate('internship')
    .populate('student');
  res.json(applications);
});

// GET /api/admin/reports (simple summary)
const getReports = asyncHandler(async (req, res) => {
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
const exportApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find()
    .populate('internship')
    .populate('student');

  res.json({
    exportedAt: new Date(),
    total: applications.length,
    applications,
  });
});

module.exports = {
  getAllStudents,
  getAllCompanies,
  getAllInternshipsAdmin,
  getAllApplications,
  getReports,
  exportApplications,
};
