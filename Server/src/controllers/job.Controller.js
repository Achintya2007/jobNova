const Job = require("../models/job.model");
const Application = require("../models/application.model");

const getJobs = async (req, res) => {
  try {
    const { q, location, type, company, category, experience } = req.query;
    const filter = {};

    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), "i");
      filter.$or = [
        { title: regex },
        { company: regex },
        { location: regex },
        { category: regex },
      ];
    }

    if (location && location.trim()) {
      filter.location = new RegExp(location.trim(), "i");
    }

    if (type && type !== "All") {
      filter.type = new RegExp(type.trim(), "i");
    }

    if (company && company.trim()) {
      filter.company = new RegExp(company.trim(), "i");
    }

    if (category && category !== "All") {
      const catWord = category.trim().split(/[\s&]+/)[0];
      const catRegex = new RegExp(catWord, "i");
      filter.$and = filter.$and || [];
      filter.$and.push({
        $or: [{ category: new RegExp(category.trim(), "i") }, { title: catRegex }],
      });
    }

    if (experience && experience !== "Select Experience" && experience !== "All") {
      filter.experience = new RegExp(experience.trim(), "i");
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      salary,
      type,
      category,
      experience,
      description,
      skills,
    } = req.body;

    if (!title || !company || !location || !salary) {
      return res.status(400).json({
        message: "Title, company, location and salary are required",
      });
    }

    const job = await Job.create({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      salary: salary.trim(),
      type: type || "Full Time",
      category: category || "Software Development",
      experience: experience || "Fresher",
      description: description || "",
      skills: Array.isArray(skills)
        ? skills
        : typeof skills === "string" && skills.trim()
        ? skills.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      posted: "Just now",
      hiring: true,
      status: "Active",
      postedBy: req.userId,
    });

    res.status(201).json({ message: "Job posted successfully", job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy && job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { status, hiring, title, salary, location, type, description } = req.body;
    if (status) job.status = status;
    if (hiring !== undefined) job.hiring = hiring;
    if (title) job.title = title;
    if (salary) job.salary = salary;
    if (location) job.location = location;
    if (type) job.type = type;
    if (description !== undefined) job.description = description;

    await job.save();
    res.status(200).json({ message: "Job updated", job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy && job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const applyJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { coverNote, resumeSummary } = req.body || {};

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.status === "Closed") {
      return res.status(400).json({ message: "This job is closed" });
    }

    const alreadyApplied = await Application.findOne({
      job: id,
      applicant: req.userId,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "You already applied to this job" });
    }

    const application = await Application.create({
      job: id,
      applicant: req.userId,
      name: req.user.username,
      email: req.user.email,
      phone: req.user.phone || "",
      coverNote: coverNote || "",
      resumeSummary: resumeSummary || "",
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.userId })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.userId }).sort({ createdAt: -1 });

    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicantsCount = await Application.countDocuments({ job: job._id });
        return {
          ...job.toObject(),
          applicantsCount,
        };
      })
    );

    res.status(200).json(jobsWithCounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy && job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const applicants = await Application.find({ job: job._id })
      .populate("applicant", "username email phone headline location skills avatar resumeData")
      .sort({ createdAt: -1 });

    res.status(200).json({ job, applicants });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Under Review", "Shortlisted", "Interview", "Rejected"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findById(req.params.appId).populate("job");
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (
      application.job?.postedBy &&
      application.job.postedBy.toString() !== req.userId.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    application.status = status;
    await application.save();

    res.status(200).json({ message: "Status updated", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
  applyJob,
  getMyApplications,
  getRecruiterJobs,
  getJobApplicants,
  updateApplicationStatus,
};
