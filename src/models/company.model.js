// models/CompanyProfile.js
import mongoose from 'mongoose';

const companyProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    website: String,
    location: String,
    description: String,
    industry: String,
    size: String,
  },
  { timestamps: true }
);

export default mongoose.model('CompanyProfile', companyProfileSchema);
