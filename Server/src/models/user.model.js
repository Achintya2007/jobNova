const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["jobseeker", "recruiter"],
      default: "jobseeker",
    },
    companyName: {
      type: String,
      default: "",
    },
    avatar: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZjRzh4cB2lg4zaCJZjr0qd5wBPFpoLnckncZE3cJdgg&s=10",
    },
    coverBanner: {
      type: String,
      default: "",
    },
    headline: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    about: {
      type: String,
      default: "",
    },
    skills: {
      type: [String],
      default: [],
    },
    education: {
      type: [
        {
          college: String,
          degree: String,
          year: String,
          cgpa: String,
        },
      ],
      default: [],
    },
    experience: {
      type: [
        {
          company: String,
          position: String,
          startDate: String,
          endDate: String,
          location: String,
          description: String,
        },
      ],
      default: [],
    },
    projects: {
      type: [
        {
          name: String,
          tech: String,
          github: String,
          live: String,
          description: String,
        },
      ],
      default: [],
    },
    certificates: {
      type: [
        {
          name: String,
          organization: String,
          date: String,
          link: String,
        },
      ],
      default: [],
    },
    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },
    savedJobs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
      },
    ],
    resumeData: {
      type: Object,
      default: null,
    },
  },
  { timestamps: true }
);

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;
