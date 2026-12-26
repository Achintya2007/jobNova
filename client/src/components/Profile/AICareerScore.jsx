import React, { useEffect, useState } from "react";
import {
  FaRobot,
  FaChartLine,
  FaBriefcase,
  FaCheckCircle,
  FaGraduationCap,
  FaLightbulb,
} from "react-icons/fa";

function AICareerScore() {
  const [careerScore, setCareerScore] = useState(0);
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [placement, setPlacement] = useState("Low");
  const [interviewReady, setInterviewReady] = useState("40%");
  const [resumeQuality, setResumeQuality] = useState("Average");
  const [suggestions, setSuggestions] = useState([]);

  const computeScore = () => {
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    const skills = profile.skills || JSON.parse(localStorage.getItem("skills")) || [];
    const experience = JSON.parse(localStorage.getItem("experience")) || [];
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const certificates = JSON.parse(localStorage.getItem("certificates")) || [];
    const social = JSON.parse(localStorage.getItem("socialLinks")) || {};

    let score = 0;
    if (profile.name) score += 10;
    if (profile.email) score += 10;
    if (profile.phone) score += 10;
    if (skills.length >= 3) score += 15;
    if (skills.length >= 6) score += 10;
    if (experience.length > 0) score += 15;
    if (projects.length > 0) score += 15;
    if (certificates.length > 0) score += 10;
    if (social.linkedin) score += 5;
    if (social.github) score += 5;
    if (score > 100) score = 100;

    setCareerScore(score);

    if (score >= 90) {
      setSkillLevel("Expert");
      setPlacement("Excellent");
      setInterviewReady("95%");
      setResumeQuality("Outstanding");
    } else if (score >= 75) {
      setSkillLevel("Advanced");
      setPlacement("High");
      setInterviewReady("90%");
      setResumeQuality("Excellent");
    } else if (score >= 60) {
      setSkillLevel("Intermediate");
      setPlacement("Medium");
      setInterviewReady("75%");
      setResumeQuality("Good");
    } else {
      setSkillLevel("Beginner");
      setPlacement("Low");
      setInterviewReady("50%");
      setResumeQuality("Average");
    }

    const tips = [];
    if (skills.length < 5) tips.push("Learn more technical skills.");
    if (experience.length === 0) tips.push("Add internship or work experience.");
    if (projects.length < 2) tips.push("Build more real-world projects.");
    if (certificates.length < 2) tips.push("Earn more industry certifications.");
    if (!social.github) tips.push("Add your GitHub profile.");
    if (!social.linkedin) tips.push("Add your LinkedIn profile.");
    tips.push("Keep your resume ATS friendly.");

    setSuggestions(tips);
  };

  useEffect(() => {
    computeScore();
    window.addEventListener("profileUpdated", computeScore);
    return () => window.removeEventListener("profileUpdated", computeScore);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center gap-3">
        <FaRobot className="text-3xl text-purple-600" />
        <h2 className="text-2xl font-bold">AI Career Score</h2>
      </div>

      <div className="text-center mt-8">
        <h1 className="text-6xl font-bold text-purple-600">{careerScore}%</h1>
        <p className="text-gray-500 mt-2">Overall Career Score</p>
      </div>

      <div className="mt-6">
        <div className="w-full h-4 bg-gray-200 rounded-full">
          <div
            className="h-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-700"
            style={{ width: `${careerScore}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-4 mt-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaChartLine className="text-blue-600" />
            <span>Skill Level</span>
          </div>
          <span className="font-bold text-blue-600">{skillLevel}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaBriefcase className="text-green-600" />
            <span>Placement Chance</span>
          </div>
          <span className="font-bold text-green-600">{placement}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-orange-500" />
            <span>Interview Ready</span>
          </div>
          <span className="font-bold text-orange-500">{interviewReady}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaGraduationCap className="text-purple-600" />
            <span>Resume Quality</span>
          </div>
          <span className="font-bold text-purple-600">{resumeQuality}</span>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold flex items-center gap-2">
          <FaLightbulb className="text-yellow-500" />
          AI Suggestions
        </h3>

        <ul className="mt-4 space-y-3 text-gray-600 text-sm">
          {suggestions.map((item, index) => (
            <li key={index}>✔ {item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AICareerScore;
