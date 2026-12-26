import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import LatestJobs from "../components/LatestJobs";

function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [type, setType] = useState(searchParams.get("type") || "All");
  const company = searchParams.get("company") || "";
  const category = searchParams.get("category") || "";
  const experience = searchParams.get("experience") || "";

  useEffect(() => {
    setQ(searchParams.get("q") || "");
    setLocation(searchParams.get("location") || "");
    setType(searchParams.get("type") || "All");
  }, [searchParams]);

  const applyFilters = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set("q", q.trim());
    if (location.trim()) next.set("location", location.trim());
    if (type !== "All") next.set("type", type);
    if (company) next.set("company", company);
    if (category) next.set("category", category);
    if (experience) next.set("experience", experience);
    setSearchParams(next);
  };

  const clearFilters = () => {
    setQ("");
    setLocation("");
    setType("All");
    setSearchParams({});
  };

  const hasActiveFilters =
    q || location || type !== "All" || company || category || experience;

  return (
    <div className="pt-28 min-h-screen">
      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-6">
        <form
          onSubmit={applyFilters}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 grid md:grid-cols-4 gap-3"
        >
          <div className="flex items-center border rounded-xl px-3 py-2.5">
            <FaSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search title, skill, company..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full outline-none text-sm"
            />
          </div>

          <div className="flex items-center border rounded-xl px-3 py-2.5">
            <FaMapMarkerAlt className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="City (e.g. Bangalore, Pune)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full outline-none text-sm"
            />
          </div>

          <select
            value={type}
            onChange={(e) => {
              const val = e.target.value;
              setType(val);
              const next = new URLSearchParams(searchParams);
              if (val === "All") next.delete("type");
              else next.set("type", val);
              setSearchParams(next);
            }}
            className="border rounded-xl px-3 py-2.5 outline-none text-sm bg-white"
          >
            <option value="All">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Internship">Internship</option>
          </select>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-sm py-2.5 hover:opacity-95 cursor-pointer"
            >
              Filter Jobs
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                title="Clear Filters"
                className="px-3 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-100 cursor-pointer"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </form>

        {(company || category || experience) && (
          <div className="flex flex-wrap gap-2 mt-4">
            {company && (
              <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                Company: {company}
              </span>
            )}
            {category && (
              <span className="bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
                Category: {category}
              </span>
            )}
            {experience && (
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                Experience: {experience}
              </span>
            )}
          </div>
        )}
      </div>

      <LatestJobs
        showAll={true}
        filters={{
          q: searchParams.get("q") || "",
          location: searchParams.get("location") || "",
          type: searchParams.get("type") || "All",
          company,
          category,
          experience,
        }}
      />
    </div>
  );
}

export default Jobs;
