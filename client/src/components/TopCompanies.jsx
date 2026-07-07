import google from "../assets/companyLogo/google.svg";
import microsoft from "../assets/companyLogo/microsoft.svg";
import amazon from "../assets/companyLogo/amazon.svg";
import infosys from "../assets/companyLogo/infosys.svg";
import tcs from "../assets/companyLogo/tcs.svg";
import deloitte from "../assets/companyLogo/deloitte.svg";
import ibm from "../assets/companyLogo/ibm.svg";

const companies = [
  { id: 1, name: "Google", logo: google },
  { id: 2, name: "Microsoft", logo: microsoft },
  { id: 3, name: "Amazon", logo: amazon },
  { id: 4, name: "Infosys", logo: infosys },
  { id: 5, name: "TCS", logo: tcs },
  { id: 6, name: "Deloitte", logo: deloitte },
  { id: 7, name: "IBM", logo: ibm },
];

function TopCompanies() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">
          Top Companies Hiring
        </h2>

        <button className="text-blue-600 font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5">

        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-white border border-gray-200 rounded-xl h-24 flex items-center justify-center hover:shadow-lg transition duration-300"
          >
            <img
              src={company.logo}
              alt={company.name}
              className="h-10 object-contain"
            />
          </div>
        ))}

      </div>

    </section>
  );
}

export default TopCompanies;