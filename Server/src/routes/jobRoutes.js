const express = require("express");
const router = express.Router();

const protectedRoute = require("../middleware/protectrd.middleware");
const {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
  applyJob,
  getMyApplications,
  getRecruiterJobs,
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/job.Controller");

router.get("/", getJobs);

router.get("/my-applications", protectedRoute, getMyApplications);
router.get("/recruiter/my-jobs", protectedRoute, getRecruiterJobs);
router.patch("/applications/:appId/status", protectedRoute, updateApplicationStatus);

router.post("/", protectedRoute, createJob);
router.patch("/:id", protectedRoute, updateJob);
router.delete("/:id", protectedRoute, deleteJob);
router.post("/:id/apply", protectedRoute, applyJob);
router.get("/:id/applicants", protectedRoute, getJobApplicants);

module.exports = router;
