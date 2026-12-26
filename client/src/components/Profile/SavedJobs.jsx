import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBookmark,
  FaMapMarkerAlt,
  FaBriefcase,
  FaArrowRight,
} from "react-icons/fa";
import API from "../../api";

function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    API.get("/users/saved-jobs")
      .then((res) => setJobs(res.data || []))
      .catch(() => {});
  }, [token]);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Saved Jobs</h2>
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
          {jobs.length}
        </span>
      </div>

      <div className="space-y-4 mt-6">
        {jobs.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No saved jobs yet. Bookmark jobs you like!
          </p>
        ) : (
          jobs.slice(0, 3).map((job) => (
            <div
              key={job._id}
              className="border rounded-2xl p-4 hover:shadow-lg transition"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold">{job.title}</h3>
                  <p className="text-gray-500 text-sm">{job.company}</p>
                </div>
                <FaBookmark className="text-blue-600 text-xl" />
              </div>

              <div className="flex items-center gap-3 mt-3 text-gray-500 text-sm">
                <FaMapMarkerAlt />
                <span>{job.location}</span>
              </div>

              <div className="flex items-center gap-3 mt-2 text-gray-500 text-sm">
                <FaBriefcase />
                <span>{job.type}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <Link to={jobs.length ? "/saved-jobs" : "/jobs"}>
        <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:scale-[1.02] transition cursor-pointer">
          {jobs.length ? "View All Saved Jobs" : "Browse More Jobs"}
          <FaArrowRight className="inline ml-2" />
        </button>
      </Link>
    </div>
  );
}

export default SavedJobs;
