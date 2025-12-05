// controllers/companyController.js
import asyncHandler from 'express-async-handler';
import CompanyProfile from '../models/company.model.js';
import Internship from '../models/internship.model.js';
import Application from '../models/application.model.js';

// GET /api/company/profile
export const getCompanyProfile = asyncHandler(async (req, res) => {
  const profile = await CompanyProfile.findOne({ user: req.user._id });
  if (!profile) {
    res.status(404);
    throw new Error('Company profile not found');
  }
  res.json(profile);
});

export const sendMessageToApplicant = asyncHandler(async (req, res) => {
  const { applicationId } = req.params;
  const { message } = req.body;

  const app = await Application.findById(applicationId);

  if (!app) return res.status(404).json({ message: "Application not found" });

  app.messages.push({
    sender: "company",
    text: message
  });

  await app.save();

  res.json({ success: true, messages: app.messages });
});


export const getInternshipApplicants = asyncHandler(async (req, res) => {
  const internshipId = req.params.id;

  const applications = await Application.find({ internship: internshipId })
    .populate("student", "name email")
    .populate("internship", "title");

  res.json(applications);
});

// PUT /api/company/profile
export const updateCompanyProfile = asyncHandler(async (req, res) => {
  const profile = await CompanyProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, upsert: true }
  );
  res.json(profile);
});

// GET /api/company/internships
export const getCompanyInternships = asyncHandler(async (req, res) => {
  const companyProfile = await CompanyProfile.findOne({ user: req.user._id });
  if (!companyProfile) {
    res.status(404);
    throw new Error('Company profile not found');
  }

  const internships = await Internship.find({ company: companyProfile._id });
  res.json(internships);
});

// GET /api/company/internships/:id/applications
export const getInternshipApplications = asyncHandler(async (req, res) => {
  const internshipId = req.params.id;

  const applications = await Application.find({ internship: internshipId })
    .populate('student');
  res.json(applications);
});

// PATCH /api/company/applications/:id/status
export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // accepted or rejected

  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }

  application.status = status;
  await application.save();

  res.json({ message: 'Application status updated', application });
});
