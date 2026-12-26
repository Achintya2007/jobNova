import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";

const popularTags = ["React", "JavaScript", "UI/UX", "Python", "Data Analyst"];

function SearchBar() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    if (experience && experience !== "Select Experience") {
      params.set("experience", experience);
    }
    const query = params.toString();
    navigate(query ? `/jobs?${query}` : "/jobs");
  };

  return (
    <div className="max-w-6xl mx-auto relative -mt-16 z-20 px-5">
      <form
        onSubmit={handleSearch}
        className="bg-[#0B1635] rounded-2xl p-6 shadow-2xl"
      >
        <div className="grid lg:grid-cols-4 gap-4">
          {/* Job */}
          <div className="bg-white rounded-lg px-4 py-3">
            <label className="text-sm font-semibold text-gray-700">
              Job Title / Keyword
            </label>
            <div className="flex items-center mt-2">
              <FaSearch className="text-gray-400" />
              <input
                type="text"
                placeholder="e.g. React Developer"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="ml-3 w-full outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-lg px-4 py-3">
            <label className="text-sm font-semibold text-gray-700">
              Location
            </label>
            <div className="flex items-center mt-2">
              <FaMapMarkerAlt className="text-gray-400" />
              <input
                type="text"
                placeholder="e.g. Bangalore"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="ml-3 w-full outline-none"
              />
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-lg px-4 py-3">
            <label className="text-sm font-semibold text-gray-700">
              Experience
            </label>
            <div className="flex items-center mt-2">
              <FaBriefcase className="text-gray-400" />
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="ml-3 w-full outline-none bg-transparent"
              >
                <option value="">Select Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="1 Year">1 Year</option>
                <option value="2 Years">2 Years</option>
                <option value="3+ Years">3+ Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:scale-[1.02] duration-300 py-3 cursor-pointer"
          >
            Search Jobs
          </button>
        </div>

        {/* Popular Searches */}
        <div className="mt-5 flex flex-wrap gap-3 items-center">
          <p className="text-gray-300 text-sm">Popular Searches:</p>

          {popularTags.map((tag) => (
            <button
              type="button"
              key={tag}
              onClick={() => navigate(`/jobs?q=${encodeURIComponent(tag)}`)}
              className="bg-gray-700 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded-full transition cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}

export default SearchBar;
