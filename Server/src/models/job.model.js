const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "Full Time",
    },
    category: {
      type: String,
      default: "Software Development",
    },
    experience: {
      type: String,
      default: "Fresher",
    },
    description: {
      type: String,
      default: "",
    },
    skills: {
      type: [String],
      default: [],
    },
    posted: {
      type: String,
      default: "Just now",
    },
    hiring: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ["Active", "Closed"],
      default: "Active",
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
