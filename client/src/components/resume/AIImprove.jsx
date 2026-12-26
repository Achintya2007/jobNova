import React, { useState } from "react";
import toast from "react-hot-toast";
import API from "../../api";

function AIImprove() {
  const [loading, setLoading] = useState(false);

  const improveResume = () => {
    const data = JSON.parse(localStorage.getItem("resumeBuilder"));

    if (!data) {
      toast.error("Please create your resume first");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const improvedData = {
        ...data,
        summary:
          data.summary ||
          `Motivated ${data.degree || "Software"} student skilled in ${
            data.skills || "React.js, Node.js, Python, SQL"
          }. Strong problem-solving abilities with hands-on experience building full-stack web applications.`,
        skills: data.skills?.includes("Problem Solving")
          ? data.skills
          : `${data.skills || ""}, Problem Solving, Teamwork, Communication`.replace(
              /^,\s*/,
              ""
            ),
        projects: data.projects || "JobNova Full-Stack Job Portal",
        achievements:
          data.achievements ||
          "Built multiple full-stack projects and completed industry certifications.",
      };

      localStorage.setItem("resumeBuilder", JSON.stringify(improvedData));
      window.dispatchEvent(new Event("resumeUpdated"));

      if (localStorage.getItem("token")) {
        API.put("/users/profile", { resumeData: improvedData }).catch(() => {});
      }

      setLoading(false);
      toast.success("Resume improved successfully!");
    }, 1000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
      <h2 className="text-2xl font-bold mb-3">AI Resume Improvement</h2>
      <p className="text-gray-500 mb-6">
        Let AI polish your summary, skills, and achievements.
      </p>

      <button
        onClick={improveResume}
        disabled={loading}
        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl hover:shadow-lg disabled:opacity-60 cursor-pointer"
      >
        {loading ? "Improving..." : "✨ Improve Resume with AI"}
      </button>
    </div>
  );
}

export default AIImprove;
