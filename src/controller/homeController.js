// controllers/homeController.js
const asyncHandler = require('express-async-handler');
const Internship = require('../models/internship.model');

/**
 * GET /api/home/internships-preview
 * Returns latest active internships (limit configurable)
 */
const getInternshipsPreview = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 6;
  const internships = await Internship.find({ isActive: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('company', 'companyName'); // populate companyName
  res.json(internships);
});

/**
 * GET /api/home/notifications
 * Returns a small list of notifications (mock for now)
 */
const getNotifications = asyncHandler(async (req, res) => {
  // Example static notifications - replace with DB later if needed
  const notifications = [
    {
      id: 'n1',
      title: 'Work-Based Learning Cohort Open',
      body: 'Applications open for the Nov cohort. Deadline: Dec 15, 2025',
      date: new Date().toISOString(),
      type: 'info',
    },
    {
      id: 'n2',
      title: 'New Internships Added',
      body: '50+ new internships in Software Development.',
      date: new Date().toISOString(),
      type: 'success',
    },
    {
      id: 'n3',
      title: 'Resume Workshop',
      body: 'Live workshop on Dec 2, 2025 at 5 PM IST.',
      date: new Date().toISOString(),
      type: 'event',
    },
  ];

  res.json(notifications);
});

/**
 * GET /api/home/wbl-programs
 * Returns Work-Based Learning Programs (mock for now)
 */
const getWBLPrograms = asyncHandler(async (req, res) => {
  const programs = [
    {
      id: 'wbl1',
      title: 'Full-Stack WBL Program',
      summary:
        '12-week program pairing you with mentors and a final project with a company.',
      duration: '12 weeks',
      stipend: 'Paid',
    },
    {
      id: 'wbl2',
      title: 'Data Science WBL Program',
      summary:
        '10-week hands-on data science program with real datasets and mentor reviews.',
      duration: '10 weeks',
      stipend: 'Paid',
    },
  ];
  res.json(programs);
});

/**
 * GET /api/home/offer-letter-info
 * Returns info about offer letters & certifications
 */
const getOfferLetterInfo = asyncHandler(async (req, res) => {
  res.json({
    enabled: true,
    summary:
      'After successful internship completion and company approval, the student receives an official offer letter and a verified completion certificate.',
    steps: [
      'Company evaluates candidate performance',
      'Company issues offer letter via portal',
      'Portal issues verified certificate on completion',
    ],
    sampleDocumentUrl: '', // fill later if you host templates
  });
});

module.exports = {
  getInternshipsPreview,
  getNotifications,
  getWBLPrograms,
  getOfferLetterInfo,
};
