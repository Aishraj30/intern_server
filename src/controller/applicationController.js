// controllers/applicationController.js
import asyncHandler from "express-async-handler";
import Application from "../models/application.model.js";
import StudentProfile from "../models/student.model.js";
import Internship from "../models/internship.model.js";
import Certificate from "../models/certificate.model.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

// ===============================
// 📌 GET ALL CERTIFICATES
// ===============================
export const getCertificates = asyncHandler(async (req, res) => {
  const certs = await Certificate.find({ student: req.user._id })
    .populate("internship", "title")
    .populate("company", "companyName")
    .sort({ createdAt: -1 });

  res.json(certs);
});

// ===============================
// 📌 DOWNLOAD CERTIFICATE
// ===============================
export const downloadCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findById(req.params.id);

  if (!cert) return res.status(404).json({ message: "Certificate not found" });

  return res.download(path.resolve(cert.certificateUrl));
});

// ===============================
// 📌 APPLY FOR INTERNSHIP + GENERATE CERT PDF
// ===============================
export const applyForInternship = asyncHandler(async (req, res) => {
  const { internshipId } = req.body;
  console.log("📌 Request received:", req.body);

  if (!internshipId) return res.status(400).json({ message: "internshipId is required" });

  const studentProfile = await StudentProfile.findOne({ user: req.user._id }).populate("user");
  if (!studentProfile) return res.status(404).json({ message: "Student profile not found" });

  const internship = await Internship.findById(internshipId).populate("company", "companyName");
  if (!internship) return res.status(404).json({ message: "Internship not found" });

  // ❗ correct duplicate check (use studentProfile._id)
  const exists = await Application.findOne({
    internship: internshipId,
    student: studentProfile._id,
  });

  if (exists) return res.status(400).json({ message: "Already applied" });

  // 1️⃣ Create Application entry
  const application = await Application.create({
    internship: internshipId,
    student: studentProfile._id,
    resumeUrl: studentProfile.resumeUrl || null,
  });

  // 2️⃣ Push applicant
  internship.applicants = internship.applicants || [];

  if (!internship.applicants.includes(studentProfile._id)) {
    internship.applicants.push(studentProfile._id);
    await internship.save();
  }

  console.log("📌 Application stored:", application);

  // ===========================
  // 📌 Generate Certificate PDF
  // ===========================
  const certificateDir = path.join("uploads", "certificates");
  if (!fs.existsSync(certificateDir)) fs.mkdirSync(certificateDir, { recursive: true });

  const certificatePath = path.join(certificateDir, `${studentProfile._id}-${internshipId}.pdf`);

  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(certificatePath));

  doc.fontSize(26).text("Internship Application Certificate", { align: "center" });
  doc.moveDown();
  doc.fontSize(16).text("This is to certify that", { align: "center" });
  doc.moveDown();

  // Student name
  doc.fontSize(20).text(studentProfile.user.name, { align: "center", underline: true });
  doc.moveDown();

  const companyName = internship.company?.companyName || "the company";

  doc.fontSize(16).text(
    `has successfully applied for the internship "${internship.title}" at ${companyName}.`,
    { align: "center" }
  );

  doc.moveDown();
  doc.fontSize(14).text(`Issued on: ${new Date().toLocaleDateString()}`, { align: "center" });

  doc.end();

  // 3️⃣ Save Certificate record
  const certificate = await Certificate.create({
    student: studentProfile._id,
    internship: internshipId,
    company: internship.company?._id || null,
    certificateUrl: certificatePath,
  });

  // 4️⃣ Attach certificate to application
  application.certificate = certificate._id;
  await application.save();

  console.log("🎉 Certificate Generated:", certificate);

  res.status(201).json({
    message: "Applied successfully & certificate generated",
    application,
    certificateUrl: certificatePath,
  });
});
