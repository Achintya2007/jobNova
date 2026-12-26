import React, { useEffect, useState } from "react";
import { FaUserTie, FaBriefcase, FaCheckCircle, FaCheck } from "react-icons/fa";

function ProfileCompletion() {
  const [profile, setProfile] = useState({});
  const [percentage, setPercentage] = useState(0);

  const calculate = () => {
    const data = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    const experience = JSON.parse(localStorage.getItem("experience")) || [];
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const certificates = JSON.parse(localStorage.getItem("certificates")) || [];
    const social = JSON.parse(localStorage.getItem("socialLinks")) || {};

    const merged = {
      ...data,
      experience: experience.length ? experience : data.experience,
      projects: projects.length ? projects : data.projects,
      certificates: certificates.length ? certificates : data.certificates,
      linkedin: social.linkedin || data.linkedin,
      github: social.github || data.github,
    };

    setProfile(merged);

    const fields = [
      merged.name,
      merged.email,
      merged.phone,
      merged.location,
      merged.headline,
      merged.about,
      merged.skills?.length,
      merged.education?.length,
      merged.experience?.length,
      merged.projects?.length,
      merged.certificates?.length,
      merged.linkedin || merged.github,
    ];

    const completed = fields.filter(Boolean).length;
    setPercentage(Math.round((completed / fields.length) * 100));
  };

  useEffect(() => {
    calculate();
    window.addEventListener("profileUpdated", calculate);
    return () => window.removeEventListener("profileUpdated", calculate);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold">Profile Strength</h2>

      <div className="flex justify-between mt-6 mb-2">
        <span className="font-semibold">Completion</span>
        <span
          className={`font-bold ${
            percentage >= 80
              ? "text-green-600"
              : percentage >= 50
              ? "text-yellow-500"
              : "text-red-500"
          }`}
        >
          {percentage}%
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`h-3 rounded-full transition-all duration-700 ${
            percentage >= 80
              ? "bg-green-500"
              : percentage >= 50
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="mt-8 space-y-4">
        <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3">
          <FaUserTie className="text-blue-600 text-xl" />
          <div>
            <h3 className="font-bold">Recruiter Visibility</h3>
            <p className="text-gray-500 text-sm">
              {percentage >= 80 ? "High" : percentage >= 50 ? "Medium" : "Low"}
            </p>
          </div>
        </div>

        <div className="bg-green-50 rounded-xl p-4 flex items-center gap-3">
          <FaBriefcase className="text-green-600 text-xl" />
          <div>
            <h3 className="font-bold">Hiring Chances</h3>
            <p className="text-gray-500 text-sm">
              {percentage >= 80
                ? "Excellent"
                : percentage >= 50
                ? "Good"
                : "Needs Improvement"}
            </p>
          </div>
        </div>

        <div className="bg-purple-50 rounded-xl p-4 flex items-center gap-3">
          <FaCheckCircle className="text-purple-600 text-xl" />
          <div>
            <h3 className="font-bold">Profile Status</h3>
            <p className="text-gray-500 text-sm">
              {percentage >= 80 ? "Completed" : "Complete your profile"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-lg">AI Suggestions</h3>

        <div className="mt-4 space-y-3 text-gray-600">
          {!profile.skills?.length && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add more technical skills.
            </div>
          )}
          {!profile.education?.length && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add education details.
            </div>
          )}
          {!profile.experience?.length && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add internship or experience.
            </div>
          )}
          {!profile.projects?.length && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add project achievements.
            </div>
          )}
          {!profile.certificates?.length && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add certifications.
            </div>
          )}
          {!profile.linkedin && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add LinkedIn profile.
            </div>
          )}
          {!profile.github && (
            <div className="flex items-center gap-2">
              <FaCheck className="text-purple-600" />
              Add GitHub profile.
            </div>
          )}
          {percentage >= 90 && (
            <div className="text-green-600 font-semibold">
              🎉 Excellent! Your profile is recruiter ready.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileCompletion;
