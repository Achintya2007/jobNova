import React, { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaBookmark,
  FaCode,
  FaProjectDiagram,
  FaCertificate,
  FaCheckCircle,
} from "react-icons/fa";
import API from "../../api";

function DashboardStats() {
  const [appliedCount, setAppliedCount] = useState(0);
  const [savedCount, setSavedCount] = useState(0);
  const [counts, setCounts] = useState({
    skills: 0,
    projects: 0,
    certs: 0,
  });

  const loadLocal = () => {
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const certs = JSON.parse(localStorage.getItem("certificates")) || [];
    setCounts({
      skills: profile.skills?.length || 0,
      projects: projects.length,
      certs: certs.length,
    });
  };

  useEffect(() => {
    loadLocal();
    window.addEventListener("profileUpdated", loadLocal);

    if (localStorage.getItem("token")) {
      API.get("/jobs/my-applications")
        .then((res) => setAppliedCount((res.data || []).length))
        .catch(() => {});
      API.get("/users/saved-jobs")
        .then((res) => setSavedCount((res.data || []).length))
        .catch(() => {});
    }

    return () => window.removeEventListener("profileUpdated", loadLocal);
  }, []);

  const stats = [
    {
      title: "Applied Jobs",
      value: appliedCount,
      icon: <FaBriefcase className="text-purple-600 text-2xl" />,
      bg: "bg-purple-50",
    },
    {
      title: "Saved Jobs",
      value: savedCount,
      icon: <FaBookmark className="text-blue-600 text-2xl" />,
      bg: "bg-blue-50",
    },
    {
      title: "Skills Added",
      value: counts.skills,
      icon: <FaCode className="text-green-600 text-2xl" />,
      bg: "bg-green-50",
    },
    {
      title: "Projects",
      value: counts.projects,
      icon: <FaProjectDiagram className="text-pink-600 text-2xl" />,
      bg: "bg-pink-50",
    },
    {
      title: "Certificates",
      value: counts.certs,
      icon: <FaCertificate className="text-orange-600 text-2xl" />,
      bg: "bg-orange-50",
    },
    {
      title: "Profile Status",
      value: localStorage.getItem("token") ? "Active" : "Guest",
      icon: <FaCheckCircle className="text-green-600 text-2xl" />,
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((item, index) => (
        <div
          key={index}
          className={`${item.bg} rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
            </div>
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
