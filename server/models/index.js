import mongoose from 'mongoose';

const { Schema, model } = mongoose;

// Site content (projects, blogs, testimonials) lives in shared/content.js.
// MongoDB stores only what visitors submit.
const enquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    project: { type: String, trim: true, maxlength: 120 },
    subject: { type: String, trim: true, maxlength: 60 },
    message: { type: String, trim: true, maxlength: 2000 },
    consent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Enquiry = model('Enquiry', enquirySchema);
