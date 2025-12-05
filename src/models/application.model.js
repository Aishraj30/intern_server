// models/application.model.js
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentProfile", // correct (not User)
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },

    message: String, // student's cover msg
    resumeUrl: String,

    // -------------------------
    // COMPANY-STUDENT CHAT
    // -------------------------
    messages: [
      {
        sender: {
          type: String,
          enum: ["company", "student"],
          required: true,
        },
        text: {
          type: String,
          required: true,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // -------------------------
    // CERTIFICATE WHEN APPLIED
    // -------------------------
    certificate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Certificate",
      default: null,
    },

    // -------------------------
    // OFFER LETTER WHEN ACCEPTED
    // -------------------------
    offerLetterUrl: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
