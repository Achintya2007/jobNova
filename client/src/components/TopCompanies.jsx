import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import logoMap from "../assets/companyLogo/logoMap";

function TopCompanies({ showAll = false, search = "" }) {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    API.get("/companies")
      .then((res) => setCompanies(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredCompanies = companies.filter(
    (company) =>
      company.name?.toLowerCase().includes(search.toLowerCase()) ||
      company.location?.toLowerCase().includes(search.toLowerCase())
  );

  const displayedCompanies = showAll
    ? filteredCompanies
    : filteredCompanies.slice(0, 7);

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Top Companies Hiring
        </h2>

        {!showAll && (
          <Link
            to="/companies"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All →
          </Link>
        )}
      </div>

      {displayedCompanies.length === 0 ? (
        <div className="bg-white rounded-2xl border p-10 text-center text-gray-500">
          No companies matched "{search}".
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {displayedCompanies.map((company) => (
            <div
              key={company._id}
              onClick={() =>
                navigate(`/jobs?company=${encodeURIComponent(company.name)}`)
              }
              className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-5 flex flex-col items-center cursor-pointer"
            >
              <img
                src={logoMap[company.name] || company.logo}
                alt={company.name}
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `https://placehold.co/100x100?text=${encodeURIComponent(
                    company.name
                  )}`;
                }}
              />

              <h3 className="mt-3 font-semibold text-gray-800 text-center">
                {company.name}
              </h3>

              <p className="text-blue-600 text-sm mt-1">{company.jobs} Jobs</p>

              <p className="text-gray-500 text-xs">{company.location}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default TopCompanies;
