// models/StudentProfile.js
import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    personalDetails: {
      phone: String,
      address: String,
      city: String,
      state: String,
      country: String,
    },
    education: [
      {
        institution: String,
        degree: String,
        fieldOfStudy: String,
        startYear: Number,
        endYear: Number,
        isCurrent: Boolean,
      },
    ],
    skills: [String],
    resumeUrl: String, // store uploaded resume link
    experience: [
      {
        company: String,
        role: String,
        description: String,
        startDate: Date,
        endDate: Date,
        isCurrent: Boolean,
      },
    ],
    certifications: [
      {
        title: String,
        issuer: String,
        issueDate: Date,
        credentialUrl: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('StudentProfile', studentProfileSchema);
