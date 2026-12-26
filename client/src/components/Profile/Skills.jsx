import React, { useEffect, useState } from "react";
import { FaCode, FaPlus, FaTimes } from "react-icons/fa";
import API from "../../api";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    if (profile.skills) {
      setSkills(profile.skills);
    }
  }, []);

  const saveSkills = async (newSkills) => {
    setSkills(newSkills);

    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    profile.skills = newSkills;
    localStorage.setItem("jobnovaProfile", JSON.stringify(profile));
    window.dispatchEvent(new Event("profileUpdated"));

    if (localStorage.getItem("token")) {
      API.put("/users/profile", { skills: newSkills }).catch(() => {});
    }
  };

  const addSkill = () => {
    if (!input.trim()) return;
    if (skills.includes(input.trim())) return;

    saveSkills([...skills, input.trim()]);
    setInput("");
  };

  const removeSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    saveSkills(updated);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaCode className="text-blue-600 text-2xl" />
        <h2 className="text-2xl font-bold">Skills</h2>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Add Skill..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
          className="flex-1 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={addSkill}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl cursor-pointer"
        >
          <FaPlus />
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        {skills.length === 0 ? (
          <p className="text-gray-400">No Skills Added</p>
        ) : (
          skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full flex items-center gap-2"
            >
              {skill}
              <FaTimes
                className="cursor-pointer"
                onClick={() => removeSkill(index)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Skills;
