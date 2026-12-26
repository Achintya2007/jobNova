import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaBookmark,
  FaRegBookmark,
  FaClock,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import toast from "react-hot-toast";
import API from "../api";
import companyLogos from "../assets/companyLogo/companyLogos";

function LatestJobs({ showAll = false, filters = {} }) {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);

  const [selectedJob, setSelectedJob] = useState(null);
  const [coverNote, setCoverNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (filters.q) params.q = filters.q;
    if (filters.location) params.location = filters.location;
    if (filters.type && filters.type !== "All") params.type = filters.type;
    if (filters.company) params.company = filters.company;
    if (filters.category) params.category = filters.category;
    if (filters.experience) params.experience = filters.experience;

    API.get("/jobs", { params })
      .then((res) => setJobs(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [
    filters.q,
    filters.location,
    filters.type,
    filters.company,
    filters.category,
    filters.experience,
  ]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    API.get("/users/saved-jobs")
      .then((res) => {
        setSavedIds((res.data || []).map((j) => j._id));
      })
      .catch(() => {});

    API.get("/jobs/my-applications")
      .then((res) => {
        setAppliedIds((res.data || []).map((a) => a.job?._id).filter(Boolean));
      })
      .catch(() => {});
  }, []);

  const handleToggleSave = async (jobId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to save jobs");
      navigate("/login");
      return;
    }

    try {
      const res = await API.post(`/users/saved-jobs/${jobId}`);
      if (res.data.saved) {
        setSavedIds((prev) => [...prev, jobId]);
        toast.success("Job saved!");
      } else {
        setSavedIds((prev) => prev.filter((id) => id !== jobId));
        toast.success("Removed from saved jobs");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update saved jobs");
    }
  };

  const openApplyModal = (job) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to apply for jobs");
      navigate("/login");
      return;
    }
    setCoverNote("");
    setSelectedJob(job);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    setSubmitting(true);
    try {
      const resumeData = JSON.parse(localStorage.getItem("resumeBuilder"));
      const resumeSummary = resumeData
        ? `${resumeData.degree || ""} | Skills: ${resumeData.skills || ""}`
        : "";

      await API.post(`/jobs/${selectedJob._id}/apply`, {
        coverNote,
        resumeSummary,
      });

      setAppliedIds((prev) => [...prev, selectedJob._id]);
      toast.success(`Applied to ${selectedJob.title} at ${selectedJob.company}!`);
      setSelectedJob(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not apply");
    } finally {
      setSubmitting(false);
    }
  };

  const displayedJobs = showAll ? jobs : jobs.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {showAll ? "Available Job Openings" : "Latest Job Opportunities"}
          </h2>
          <p className="text-gray-500 mt-2">
            {showAll
              ? `${jobs.length} matching jobs found`
              : "Discover jobs from top companies."}
          </p>
        </div>

        {!showAll && (
          <Link
            to="/jobs"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All →
          </Link>
        )}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-white rounded-3xl border border-gray-200 p-6 h-72 animate-pulse"
            >
              <div className="h-12 w-12 bg-gray-200 rounded-xl mb-6" />
              <div className="h-5 w-3/4 bg-gray-200 rounded mb-4" />
              <div className="h-4 w-1/2 bg-gray-200 rounded mb-3" />
              <div className="h-10 w-full bg-gray-200 rounded-xl mt-10" />
            </div>
          ))}
        </div>
      ) : displayedJobs.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center">
          <h3 className="text-xl font-bold text-gray-800">No Jobs Found</h3>
          <p className="text-gray-500 mt-2">
            Try clearing some filters or searching with another keyword.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedJobs.map((job) => {
            const isSaved = savedIds.includes(job._id);
            const isApplied = appliedIds.includes(job._id);

            return (
              <div
                key={job._id}
                className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Company */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <img
                          src={
                            companyLogos[job.company] ||
                            companyLogos[job.company?.trim()] ||
                            job.logo
                          }
                          alt={job.company}
                          className="h-8 w-8 object-contain"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = `https://placehold.co/60x60?text=${encodeURIComponent(
                              job.company || "J"
                            )}`;
                          }}
                        />
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {job.company}
                        </h4>
                        <p className="text-xs text-green-600">
                          {job.status === "Closed"
                            ? "Closed"
                            : job.hiring
                            ? "Actively Hiring"
                            : "Hiring"}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleSave(job._id)}
                      title={isSaved ? "Remove bookmark" : "Save job"}
                      className={`text-lg cursor-pointer transition ${
                        isSaved
                          ? "text-blue-600"
                          : "text-gray-400 hover:text-blue-600"
                      }`}
                    >
                      {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                    </button>
                  </div>

                  {/* Job Title */}
                  <h3 className="text-lg font-bold mt-6 text-gray-900">
                    {job.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-2 mt-4 text-gray-500 text-sm">
                    <FaMapMarkerAlt />
                    <span>{job.location}</span>
                  </div>

                  {/* Salary */}
                  <div className="flex items-center gap-2 mt-2.5 text-blue-600 font-semibold text-sm">
                    <FaBriefcase />
                    <span>{job.salary}</span>
                  </div>

                  {/* Job Type */}
                  <div className="flex justify-between items-center mt-5">
                    <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">
                      {job.type}
                    </span>

                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <FaClock />
                      <span>{job.posted || "Recently"}</span>
                    </div>
                  </div>
                </div>

                {/* Apply Button */}
                {isApplied ? (
                  <button
                    disabled
                    className="w-full mt-6 py-3 rounded-xl bg-green-100 text-green-700 font-semibold flex items-center justify-center gap-2"
                  >
                    <FaCheckCircle />
                    Applied
                  </button>
                ) : (
                  <button
                    onClick={() => openApplyModal(job)}
                    disabled={job.status === "Closed"}
                    className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    {job.status === "Closed" ? "Closed" : "Apply Now"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-7 shadow-2xl relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl cursor-pointer"
            >
              <FaTimes />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <img
                  src={
                    companyLogos[selectedJob.company] ||
                    selectedJob.logo ||
                    `https://placehold.co/60x60?text=${encodeURIComponent(
                      selectedJob.company
                    )}`
                  }
                  alt={selectedJob.company}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedJob.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedJob.company} • {selectedJob.location} •{" "}
                  {selectedJob.salary}
                </p>
              </div>
            </div>

            {selectedJob.description && (
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl mb-4">
                {selectedJob.description}
              </p>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Note (Optional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell the recruiter why you're a good fit..."
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 py-3 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-95 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default LatestJobs;
