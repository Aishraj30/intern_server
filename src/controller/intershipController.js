// controllers/internshipController.js
import asyncHandler from 'express-async-handler';
import Internship from '../models/internship.model.js';
import CompanyProfile from '../models/company.model.js';

// PUBLIC: GET /api/internships (for home page/internship listing)
export const getAllInternships = asyncHandler(async (req, res) => {
  const internships = await Internship.find({ status: "open" })
    .populate("company", "companyName");

  console.log("📌 Fetched Internships:", internships);
  res.json(internships);
});
// COMPANY: POST /api/internships
export const createInternship = asyncHandler(async (req, res) => {
  const companyProfile = await CompanyProfile.findOne({ user: req.user._id });
  if (!companyProfile) {
    res.status(404);
    throw new Error('Company profile not found');
  }

  const internship = await Internship.create({
    company: companyProfile._id,
    ...req.body,
  });

  res.status(201).json(internship);
});

// COMPANY: PUT /api/internships/:id
export const updateInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true }
  );

  if (!internship) {
    res.status(404);
    throw new Error('Internship not found');
  }

  res.json(internship);
});

// COMPANY/ADMIN: DELETE /api/internships/:id
export const deleteInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.findById(req.params.id);

  if (!internship) {
    res.status(404);
    throw new Error('Internship not found');
  }

  await internship.deleteOne();
  res.json({ message: 'Internship deleted' });
});
