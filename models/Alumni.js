const mongoose = require("mongoose");

const alumniSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    batch: { type: String, required: true },
    degree: { type: String },
    currentPosition: { type: String },
    company: { type: String },
    location: { type: String },
    email: { type: String, lowercase: true, trim: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Alumni", alumniSchema);
