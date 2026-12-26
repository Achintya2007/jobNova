import React, { useState } from "react";
import TopCompanies from "../components/TopCompanies";

function Companies() {
  const [search, setSearch] = useState("");

  return (
    <div className="pt-28 min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-gray-900">Top Companies</h1>

        <p className="text-gray-600 mt-3 text-lg">
          Explore India's best companies hiring for Software, Data Science, AI,
          Marketing, HR and many more.
        </p>

        {/* Search */}
        <div className="mt-8">
          <input
            type="text"
            placeholder="🔍 Search companies by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-[450px] px-5 py-3 bg-white border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-600">30+</h2>
            <p className="text-gray-500 mt-2">Companies</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-green-600">500+</h2>
            <p className="text-gray-500 mt-2">Open Jobs</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-purple-600">18+</h2>
            <p className="text-gray-500 mt-2">Cities</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-red-500">95%</h2>
            <p className="text-gray-500 mt-2">Hiring Rate</p>
          </div>
        </div>
      </div>

      {/* Companies */}
      <div className="mt-10">
        <TopCompanies showAll={true} search={search} />
      </div>
    </div>
  );
}

export default Companies;
