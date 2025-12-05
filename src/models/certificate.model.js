import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: "Internship", required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: "CompanyProfile", required: true },
  certificateUrl: { type: String, required: true },
  issuedDate: { type: Date, default: Date.now }
});

export default mongoose.model("Certificate", certificateSchema);
