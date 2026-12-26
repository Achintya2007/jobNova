import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaBookmark,
  FaFileAlt,
  FaUser,
} from "react-icons/fa";
import API from "../api";

function UserDashboard() {
  const [applications, setApplications] = useState([]);
  const [savedCount, setSavedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("jobnovaUser")) || null;
  const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
  const resume = JSON.parse(localStorage.getItem("resumeBuilder")) || null;
  const token = localStorage.getItem("token");

  // Calculate ATS score from saved resume
  const getAtsScore = () => {
    if (!resume) return 0;
    let s = 0;
    if (resume.name) s += 10;
    if (resume.email) s += 10;
    if (resume.phone) s += 10;
    if (resume.college) s += 10;
    if (resume.degree) s += 10;
    if (resume.skills) s += 20;
    if (resume.projects) s += 20;
    if (resume.certificates) s += 10;
    return s;
  };

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    Promise.all([
      API.get("/jobs/my-applications").catch(() => ({ data: [] })),
      API.get("/users/saved-jobs").catch(() => ({ data: [] })),
    ])
      .then(([appsRes, savedRes]) => {
        setApplications(appsRes.data || []);
        setSavedCount((savedRes.data || []).length);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const statusBadge = (status) => {
    if (status === "Shortlisted") return "bg-green-100 text-green-700";
    if (status === "Interview") return "bg-blue-100 text-blue-700";
    if (status === "Rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  const displayName = profile.name || user?.username || "";

  return (
    <div className="pt-28 bg-gray-100 min-h-screen pb-14">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">
            Welcome Back{displayName ? `, ${displayName}` : ""} 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your profile and track your job applications.
          </p>
        </div>

        <Link
          to="/jobs"
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-95 transition"
        >
          Browse Jobs
        </Link>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <FaBriefcase className="text-blue-600 text-3xl mb-4" />
          <h2 className="text-gray-500">Applied Jobs</h2>
          <h1 className="text-3xl font-bold mt-2">{applications.length}</h1>
        </div>

        <Link to="/saved-jobs" className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition">
          <FaBookmark className="text-purple-600 text-3xl mb-4" />
          <h2 className="text-gray-500">Saved Jobs</h2>
          <h1 className="text-3xl font-bold mt-2">{savedCount}</h1>
        </Link>

        <Link to="/resume" className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition">
          <FaFileAlt className="text-green-600 text-3xl mb-4" />
          <h2 className="text-gray-500">ATS Score</h2>
          <h1 className="text-3xl font-bold mt-2">{getAtsScore()}%</h1>
        </Link>

        <Link to="/profile" className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition">
          <FaUser className="text-orange-500 text-3xl mb-4" />
          <h2 className="text-gray-500">Profile Status</h2>
          <h1 className="text-2xl font-bold mt-2">
            {profile.skills?.length ? "Active" : "Incomplete"}
          </h1>
        </Link>
      </div>

      {/* Recent Applications */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="bg-white rounded-2xl shadow p-8 overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6">Recent Applications</h2>

          {!token ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">
                Please login to track your job applications.
              </p>
              <Link
                to="/login"
                className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium"
              >
                Login Now
              </Link>
            </div>
          ) : loading ? (
            <p className="text-gray-500 py-6">Loading applications...</p>
          ) : applications.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">
                You haven't applied to any jobs yet.
              </p>
              <Link
                to="/jobs"
                className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium"
              >
                Find Jobs
              </Link>
            </div>
          ) : (
            <table className="w-full min-w-[550px]">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="text-left py-3">Company</th>
                  <th className="text-left py-3">Position</th>
                  <th className="text-left py-3">Location</th>
                  <th className="text-left py-3">Applied On</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((app) => (
                  <tr key={app._id} className="border-b last:border-b-0">
                    <td className="py-4 font-medium">
                      {app.job?.company || "Company"}
                    </td>
                    <td>{app.job?.title || "Role"}</td>
                    <td className="text-gray-500">
                      {app.job?.location || "-"}
                    </td>
                    <td className="text-gray-500 text-sm">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${statusBadge(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
