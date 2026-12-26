import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaBriefcase,
  FaUsers,
  FaBuilding,
  FaCheckCircle,
  FaPlus,
  FaTimes,
  FaTrash,
} from "react-icons/fa";
import API from "../api";

function RecruiterDashboard() {
  const user = JSON.parse(localStorage.getItem("jobnovaUser")) || {};
  const token = localStorage.getItem("token");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showPostModal, setShowPostModal] = useState(false);
  const [posting, setPosting] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    company: user.companyName || "",
    location: "",
    salary: "",
    type: "Full Time",
    category: "Software Development",
    experience: "Fresher",
    skills: "",
    description: "",
  });

  const [applicantsModal, setApplicantsModal] = useState({
    open: false,
    job: null,
    applicants: [],
    loading: false,
  });

  const fetchMyJobs = async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await API.get("/jobs/recruiter/my-jobs");
      setJobs(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setPosting(true);
    try {
      const res = await API.post("/jobs", jobForm);
      toast.success(res.data.message || "Job posted!");
      setShowPostModal(false);
      setJobForm({
        title: "",
        company: user.companyName || "",
        location: "",
        salary: "",
        type: "Full Time",
        category: "Software Development",
        experience: "Fresher",
        skills: "",
        description: "",
      });
      fetchMyJobs();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post job");
    } finally {
      setPosting(false);
    }
  };

  const toggleJobStatus = async (job) => {
    const nextStatus = job.status === "Closed" ? "Active" : "Closed";
    try {
      await API.patch(`/jobs/${job._id}`, {
        status: nextStatus,
        hiring: nextStatus === "Active",
      });
      setJobs((prev) =>
        prev.map((j) =>
          j._id === job._id ? { ...j, status: nextStatus } : j
        )
      );
      toast.success(`Job marked ${nextStatus}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      await API.delete(`/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
      toast.success("Job deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const openApplicants = async (job) => {
    setApplicantsModal({ open: true, job, applicants: [], loading: true });
    try {
      const res = await API.get(`/jobs/${job._id}/applicants`);
      setApplicantsModal({
        open: true,
        job,
        applicants: res.data.applicants || [],
        loading: false,
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load applicants");
      setApplicantsModal((prev) => ({ ...prev, loading: false }));
    }
  };

  const updateApplicantStatus = async (appId, status) => {
    try {
      await API.patch(`/jobs/applications/${appId}/status`, { status });
      setApplicantsModal((prev) => ({
        ...prev,
        applicants: prev.applicants.map((a) =>
          a._id === appId ? { ...a, status } : a
        ),
      }));
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  const activeCount = jobs.filter((j) => j.status !== "Closed").length;
  const totalApplicants = jobs.reduce(
    (sum, j) => sum + (j.applicantsCount || 0),
    0
  );

  return (
    <div className="pt-28 bg-gray-100 min-h-screen pb-14">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold">Recruiter Dashboard</h1>
        <p className="text-gray-500 mt-2">
          Manage your company, jobs and applicants from one place.
        </p>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <FaBriefcase className="text-blue-600 text-3xl mb-4" />
          <h2 className="text-gray-500">Active Jobs</h2>
          <h1 className="text-3xl font-bold mt-2">{activeCount}</h1>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <FaUsers className="text-green-600 text-3xl mb-4" />
          <h2 className="text-gray-500">Total Applicants</h2>
          <h1 className="text-3xl font-bold mt-2">{totalApplicants}</h1>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <FaBuilding className="text-purple-600 text-3xl mb-4" />
          <h2 className="text-gray-500">Total Job Posts</h2>
          <h1 className="text-3xl font-bold mt-2">{jobs.length}</h1>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <FaCheckCircle className="text-orange-500 text-3xl mb-4" />
          <h2 className="text-gray-500">Company</h2>
          <h1 className="text-xl font-bold mt-2 truncate">
            {user.companyName || "Verified"}
          </h1>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => {
                if (!token) {
                  toast.error("Please login as a recruiter first");
                  return;
                }
                setShowPostModal(true);
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition flex items-center gap-2 cursor-pointer"
            >
              <FaPlus />
              Post New Job
            </button>

            <Link to="/jobs">
              <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition cursor-pointer">
                Browse Live Jobs
              </button>
            </Link>

            <Link to="/edit-profile">
              <button className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition cursor-pointer">
                Company Profile
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6">Your Job Posts</h2>

          {!token ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">
                Login with a recruiter account to post and manage jobs.
              </p>
              <Link
                to="/login"
                className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl"
              >
                Login
              </Link>
            </div>
          ) : loading ? (
            <p className="text-gray-500 py-6">Loading your jobs...</p>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">
                You haven't posted any jobs yet. Click "Post New Job" above to get started.
              </p>
            </div>
          ) : (
            <table className="w-full min-w-[650px]">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="text-left py-3">Job</th>
                  <th className="text-left py-3">Location</th>
                  <th className="text-left py-3">Salary</th>
                  <th className="text-left py-3">Applicants</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id} className="border-b last:border-b-0">
                    <td className="py-4 font-semibold">
                      {job.title}
                      <p className="text-xs text-gray-400 font-normal">
                        {job.company} • {job.type}
                      </p>
                    </td>
                    <td>{job.location}</td>
                    <td className="text-blue-600 font-medium">{job.salary}</td>
                    <td>
                      <button
                        onClick={() => openApplicants(job)}
                        className="text-blue-600 font-semibold hover:underline cursor-pointer"
                      >
                        {job.applicantsCount || 0} View
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => toggleJobStatus(job)}
                        className={`px-3 py-1 rounded-full text-sm cursor-pointer ${
                          job.status === "Closed"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {job.status || "Active"}
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeleteJob(job._id)}
                        className="text-red-500 hover:text-red-700 p-2 cursor-pointer"
                        title="Delete Job"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Post New Job Modal */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowPostModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl cursor-pointer"
            >
              <FaTimes />
            </button>

            <h2 className="text-2xl font-bold mb-5">Post a New Job</h2>

            <form onSubmit={handlePostJob} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Job Title (e.g. React Developer)"
                  value={jobForm.title}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, title: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={jobForm.company}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, company: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Location (e.g. Bangalore / Remote)"
                  value={jobForm.location}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, location: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Salary (e.g. ₹8 - ₹14 LPA)"
                  value={jobForm.salary}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, salary: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none focus:border-blue-500"
                  required
                />
                <select
                  value={jobForm.type}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, type: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none bg-white"
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Internship">Internship</option>
                </select>
                <select
                  value={jobForm.experience}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, experience: e.target.value })
                  }
                  className="border rounded-xl p-3 outline-none bg-white"
                >
                  <option value="Fresher">Fresher</option>
                  <option value="1 Year">1 Year</option>
                  <option value="2 Years">2 Years</option>
                  <option value="3+ Years">3+ Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

              <input
                type="text"
                placeholder="Required Skills (comma separated, e.g. React, Node.js, MongoDB)"
                value={jobForm.skills}
                onChange={(e) =>
                  setJobForm({ ...jobForm, skills: e.target.value })
                }
                className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
              />

              <textarea
                rows={4}
                placeholder="Job Description & Responsibilities..."
                value={jobForm.description}
                onChange={(e) =>
                  setJobForm({ ...jobForm, description: e.target.value })
                }
                className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                disabled={posting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {posting ? "Posting..." : "Publish Job"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Applicants Modal */}
      {applicantsModal.open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-7 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() =>
                setApplicantsModal({
                  open: false,
                  job: null,
                  applicants: [],
                  loading: false,
                })
              }
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl cursor-pointer"
            >
              <FaTimes />
            </button>

            <h2 className="text-2xl font-bold mb-1">
              Applicants for {applicantsModal.job?.title}
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              {applicantsModal.job?.company} • {applicantsModal.job?.location}
            </p>

            {applicantsModal.loading ? (
              <p className="text-gray-500">Loading applicants...</p>
            ) : applicantsModal.applicants.length === 0 ? (
              <p className="text-gray-500 py-6 text-center">
                No candidates have applied to this job yet.
              </p>
            ) : (
              <div className="space-y-4">
                {applicantsModal.applicants.map((app) => (
                  <div
                    key={app._id}
                    className="border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {app.applicant?.username || app.name || "Candidate"}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {app.applicant?.email || app.email}
                      </p>
                      {app.coverNote && (
                        <p className="text-sm text-gray-600 mt-2 bg-gray-50 p-2.5 rounded-lg">
                          "{app.coverNote}"
                        </p>
                      )}
                      {app.resumeSummary && (
                        <p className="text-xs text-blue-600 mt-1">
                          Resume: {app.resumeSummary}
                        </p>
                      )}
                    </div>

                    <select
                      value={app.status}
                      onChange={(e) =>
                        updateApplicantStatus(app._id, e.target.value)
                      }
                      className="border rounded-xl px-3 py-2 text-sm font-medium bg-white"
                    >
                      <option value="Under Review">Under Review</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interview">Interview</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;
