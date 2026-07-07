import {
  FaLaptopCode,
  FaPaintBrush,
  FaChartLine,
  FaDatabase,
  FaBoxOpen,
  FaUserTie,
  FaThLarge,
} from "react-icons/fa";

const categories = [
  {
    icon: <FaLaptopCode />,
    title: "Software Development",
    jobs: "12,540 Jobs",
    color: "text-blue-600",
  },
  {
    icon: <FaPaintBrush />,
    title: "Design & Creative",
    jobs: "8,230 Jobs",
    color: "text-red-500",
  },
  {
    icon: <FaChartLine />,
    title: "Marketing & Sales",
    jobs: "6,125 Jobs",
    color: "text-purple-600",
  },
  {
    icon: <FaDatabase />,
    title: "Data Science & Analytics",
    jobs: "4,890 Jobs",
    color: "text-cyan-500",
  },
  {
    icon: <FaBoxOpen />,
    title: "Product Management",
    jobs: "3,450 Jobs",
    color: "text-indigo-500",
  },
  {
    icon: <FaUserTie />,
    title: "Human Resources",
    jobs: "2,785 Jobs",
    color: "text-teal-500",
  },
  {
    icon: <FaThLarge />,
    title: "More Categories",
    jobs: "Explore",
    color: "text-gray-600",
  },
];

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-14">

      {/* Heading */}

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold text-gray-800">
          Popular Categories
        </h2>

        <button className="text-blue-600 font-medium hover:underline">
          View All
        </button>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5">

        {categories.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl border p-5 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
          >

            <div
              className={`text-3xl mb-4 ${item.color}`}
            >
              {item.icon}
            </div>

            <h3 className="font-semibold text-gray-800 text-sm">
              {item.title}
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              {item.jobs}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;