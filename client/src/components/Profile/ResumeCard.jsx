import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFilePdf,
  FaDownload,
  FaRobot,
  FaCheckCircle,
} from "react-icons/fa";
import jsPDF from "jspdf";
import toast from "react-hot-toast";

function ResumeCard() {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const load = () => {
      const data = JSON.parse(localStorage.getItem("resumeBuilder"));
      setResume(data || null);
    };
    load();
    window.addEventListener("resumeUpdated", load);
    return () => window.removeEventListener("resumeUpdated", load);
  }, []);

  const handleDownload = () => {
    if (!resume) {
      toast.error("Please create your resume first");
      navigate("/resume");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text(resume.name || "Resume", 20, 20);
    doc.setFontSize(12);
    doc.text(`${resume.email || ""}  |  ${resume.phone || ""}`, 20, 30);
    doc.text(`Education: ${resume.degree || ""} - ${resume.college || ""}`, 20, 45);
    doc.text(`Skills: ${resume.skills || ""}`, 20, 60);
    doc.text(`Projects: ${resume.projects || ""}`, 20, 75);
    doc.save(`${resume.name || "JobNova"}_Resume.pdf`);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Resume</h2>
        <FaFilePdf className="text-red-500 text-3xl" />
      </div>

      <div className="mt-5">
        <p className="font-semibold text-gray-700">Resume Status</p>
        <div
          className={`flex items-center gap-2 mt-2 ${
            resume ? "text-green-600" : "text-gray-400"
          }`}
        >
          <FaCheckCircle />
          <span>{resume ? "Resume Available" : "No Resume Found"}</span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Link to="/resume" className="block">
          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:scale-[1.02] transition cursor-pointer">
            Open Resume Builder
          </button>
        </Link>

        <button
          onClick={handleDownload}
          className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition cursor-pointer"
        >
          <FaDownload className="inline mr-2" />
          Download Resume
        </button>

        <button
          onClick={() => navigate("/resume")}
          className="w-full bg-yellow-500 text-white py-3 rounded-xl hover:bg-yellow-600 transition cursor-pointer"
        >
          <FaRobot className="inline mr-2" />
          AI Improve Resume
        </button>
      </div>
    </div>
  );
}

export default ResumeCard;
