import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Categories() {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    API.get("/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.log(err));
  }, []);

  const displayedCategories = showAll ? categories : categories.slice(0, 7);

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Popular Categories</h2>

        <button
          onClick={() => setShowAll(!showAll)}
          className="text-blue-600 font-medium hover:underline cursor-pointer"
        >
          {showAll ? "Show Less ↑" : "View All →"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5">
        {displayedCategories.map((item) => (
          <div
            key={item._id}
            onClick={() =>
              navigate(`/jobs?category=${encodeURIComponent(item.name)}`)
            }
            className="bg-white rounded-2xl border border-gray-200 p-5 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-semibold text-gray-800 text-sm">{item.name}</h3>
            <p className="text-xs text-gray-500 mt-2">{item.jobs} Jobs</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
