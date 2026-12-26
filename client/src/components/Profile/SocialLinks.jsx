import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";
import API from "../../api";

function SocialLinks() {
  const [links, setLinks] = useState({
    linkedin: "",
    github: "",
    portfolio: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("socialLinks")) || {};
    setLinks({
      linkedin: saved.linkedin || "",
      github: saved.github || "",
      portfolio: saved.portfolio || "",
    });
  }, []);

  const handleChange = (e) => {
    const updated = {
      ...links,
      [e.target.name]: e.target.value,
    };

    setLinks(updated);
    localStorage.setItem("socialLinks", JSON.stringify(updated));
    window.dispatchEvent(new Event("profileUpdated"));

    if (localStorage.getItem("token")) {
      API.put("/users/profile", { socialLinks: updated }).catch(() => {});
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Social Links</h2>

      <input
        type="url"
        name="linkedin"
        placeholder="LinkedIn URL"
        value={links.linkedin}
        onChange={handleChange}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <input
        type="url"
        name="github"
        placeholder="GitHub URL"
        value={links.github}
        onChange={handleChange}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <input
        type="url"
        name="portfolio"
        placeholder="Portfolio URL"
        value={links.portfolio}
        onChange={handleChange}
        className="w-full border rounded-xl p-3"
      />

      <div className="flex gap-6 mt-6 text-3xl">
        {links.linkedin && (
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin className="text-blue-700" />
          </a>
        )}
        {links.github && (
          <a href={links.github} target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        )}
        {links.portfolio && (
          <a href={links.portfolio} target="_blank" rel="noreferrer">
            <FaGlobe className="text-green-600" />
          </a>
        )}
      </div>
    </div>
  );
}

export default SocialLinks;
