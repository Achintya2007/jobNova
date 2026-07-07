import React from "react";

const stats = [
  { value: "100K+", label: "Jobs Available", icon: "💼" },
  { value: "50K+", label: "Companies", icon: "🏢" },
  { value: "75K+", label: "Active Users", icon: "👥" },
  { value: "95%", label: "Success Rate", icon: "🛡️" },
];

function StatsSection() {
  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 px-5 py-6 flex items-center gap-4 hover:shadow-md transition"
        >
          <div className="h-12 w-12 rounded-full bg-violet-50 flex items-center justify-center text-2xl">
            {item.icon}
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900">{item.value}</h3>
            <p className="text-sm text-gray-500">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsSection;