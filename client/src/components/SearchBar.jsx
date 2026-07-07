import React from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaBriefcase,
} from "react-icons/fa";

function SearchBar() {
  return (
    <div className="max-w-6xl mx-auto relative -mt-16 z-20 px-5">

      <div className="bg-[#0B1635] rounded-2xl p-6 shadow-2xl">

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

              <select className="ml-3 w-full outline-none">

                <option>Select Experience</option>

                <option>Fresher</option>

                <option>1 Year</option>

                <option>2 Years</option>

                <option>3+ Years</option>

                <option>5+ Years</option>

              </select>

            </div>

          </div>

          {/* Button */}

          <button className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:scale-105 duration-300">

            Search Jobs

          </button>

        </div>

        {/* Popular Searches */}

        <div className="mt-5 flex flex-wrap gap-3 items-center">

          <p className="text-gray-300 text-sm">
            Popular Searches:
          </p>

          <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full">
            React
          </span>

          <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full">
            JavaScript
          </span>

          <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full">
            UI/UX
          </span>

          <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full">
            Python
          </span>

          <span className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full">
            Data Analyst
          </span>

        </div>

      </div>

    </div>
  );
}

export default SearchBar;