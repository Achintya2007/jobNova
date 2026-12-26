import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaTrash,
  FaBookmark,
} from "react-icons/fa";
import API from "../api";
import companyLogos from "../assets/companyLogo/companyLogos";

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    API.get("/users/saved-jobs")
      .then((res) => setJobs(res.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token]);

  const removeSaved = async (jobId) => {
    try {
      await API.post(`/users/saved-jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
      toast.success("Removed from saved jobs");
    } catch (err) {
      toast.error("Could not remove job");
    }
  };

  const applyNow = async (job) => {
    try {
      await API.post(`/jobs/${job._id}/apply`, {});
      toast.success(`Applied to ${job.title} at ${job.company}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not apply");
    }
  };

  return (
    <div className="pt-28 bg-gray-50 min-h-screen pb-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Saved Jobs</h1>
            <p className="text-gray-500 mt-2">
              Jobs you bookmarked to review and apply later.
            </p>
          </div>
          <Link
            to="/jobs"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Explore More Jobs
          </Link>
        </div>

        {!token ? (
          <div className="bg-white rounded-3xl shadow p-12 text-center">
            <FaBookmark className="text-4xl text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Login Required</h2>
            <p className="text-gray-500 mb-6">
              Please login to view and manage your saved jobs.
            </p>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Login
            </Link>
          </div>
        ) : loading ? (
          <p className="text-gray-500">Loading saved jobs...</p>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-3xl shadow p-12 text-center">
            <FaBookmark className="text-4xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">
              No Saved Jobs Yet
            </h2>
            <p className="text-gray-500 mt-2 mb-6">
              Click the bookmark icon on any job card to save it here.
            </p>
            <Link
              to="/jobs"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <img
                          src={companyLogos[job.company] || job.logo}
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
                        <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full">
                          {job.type}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeSaved(job._id)}
                      className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                      title="Remove from saved"
                    >
                      <FaTrash />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold mt-5 text-gray-900">
                    {job.title}
                  </h3>

                  <div className="flex items-center gap-2 mt-3 text-gray-500 text-sm">
                    <FaMapMarkerAlt />
                    <span>{job.location}</span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 text-blue-600 font-semibold text-sm">
                    <FaBriefcase />
                    <span>{job.salary}</span>
                  </div>
                </div>

                <button
                  onClick={() => applyNow(job)}
                  className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-95 cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
