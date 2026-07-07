import google from "../assets/companyLogo/google.svg";
import microsoft from "../assets/companyLogo/microsoft.svg";
import amazon from "../assets/companyLogo/amazon.svg";
import infosys from "../assets/companyLogo/infosys.svg";

import { FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";

const jobs = [
  {
    id: 1,
    company: "Google",
    logo: google,
    title: "Frontend Developer",
    salary: "₹12 - ₹18 LPA",
    location: "Bangalore",
    type: "Full Time",
  },

  {
    id: 2,
    company: "Microsoft",
    logo: microsoft,
    title: "UI/UX Designer",
    salary: "₹10 - ₹16 LPA",
    location: "Hyderabad",
    type: "Remote",
  },

  {
    id: 3,
    company: "Amazon",
    logo: amazon,
    title: "Backend Developer",
    salary: "₹11 - ₹17 LPA",
    location: "Pune",
    type: "Hybrid",
  },

  {
    id: 4,
    company: "Infosys",
    logo: infosys,
    title: "Data Analyst",
    salary: "₹6 - ₹10 LPA",
    location: "Bangalore",
    type: "Full Time",
  },
];
function LatestJobs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex justify-between items-center mb-10">

        <h2 className="text-3xl font-bold">
          Latest Job Opportunities
        </h2>

        <button className="text-blue-600 font-semibold hover:underline">
          View All
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {jobs.map((job) => (

          <div
            key={job.id}
            className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >

            {/* Company Logo */}

            <div className="flex justify-between items-center">

              <img
                src={job.logo}
                alt={job.company}
                className="h-10 object-contain"
              />

              <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                {job.type}
              </span>

            </div>

            {/* Job Title */}

            <h3 className="text-xl font-bold mt-6">
              {job.title}
            </h3>

            <p className="text-gray-500 mt-1">
              {job.company}
            </p>

            {/* Location */}

            <div className="flex items-center gap-2 mt-5 text-gray-500">

              <FaMapMarkerAlt />

              <span>{job.location}</span>

            </div>

            {/* Salary */}

            <div className="flex items-center gap-2 mt-3 text-blue-600 font-semibold">

              <FaBriefcase />

              <span>{job.salary}</span>

            </div>

            {/* Button */}

            <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:opacity-90 transition">
              Apply Now
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default LatestJobs;