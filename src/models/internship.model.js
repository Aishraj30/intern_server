// models/Internship.js
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CompanyProfile',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String, // e.g., "Work-Based Learning Program", "Internship"
      default: 'Internship',
    },
    description: {
      type: String,
      required: true,
    },
    location: String,
    stipend: String,
    duration: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    lastDateToApply: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Internship', internshipSchema);
