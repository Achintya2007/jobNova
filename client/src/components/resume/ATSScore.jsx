import React, { useEffect, useState } from "react";

function ATSScore() {
  const [score, setScore] = useState(0);
  const [missing, setMissing] = useState([]);

  const calculateATS = () => {
    const data = JSON.parse(localStorage.getItem("resumeBuilder"));
    if (!data) {
      setScore(0);
      setMissing([
        "Name",
        "Email",
        "Phone",
        "College",
        "Degree",
        "Skills",
        "Projects",
        "Certificates",
      ]);
      return;
    }

    let ats = 0;
    const missingFields = [];

    if (data.name) ats += 10;
    else missingFields.push("Name");

    if (data.email) ats += 10;
    else missingFields.push("Email");

    if (data.phone) ats += 10;
    else missingFields.push("Phone");

    if (data.college) ats += 10;
    else missingFields.push("College");

    if (data.degree) ats += 10;
    else missingFields.push("Degree");

    if (data.skills) ats += 20;
    else missingFields.push("Skills");

    if (data.projects) ats += 20;
    else missingFields.push("Projects");

    if (data.certificates) ats += 10;
    else missingFields.push("Certificates");

    setScore(ats);
    setMissing(missingFields);
  };

  useEffect(() => {
    calculateATS();
    window.addEventListener("resumeUpdated", calculateATS);
    return () => window.removeEventListener("resumeUpdated", calculateATS);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">ATS Score</h2>

      <div className="text-center">
        <h1
          className={`text-6xl font-bold ${
            score >= 90
              ? "text-green-600"
              : score >= 70
              ? "text-yellow-500"
              : "text-red-500"
          }`}
        >
          {score}%
        </h1>
        <p className="text-gray-500 mt-3">Resume ATS Compatibility</p>
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-lg mb-4">Missing Sections</h3>

        {missing.length === 0 ? (
          <p className="text-green-600 font-semibold">
            🎉 Excellent! Your resume is ATS Friendly.
          </p>
        ) : (
          <ul className="space-y-2">
            {missing.map((item, index) => (
              <li
                key={index}
                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-lg mb-4">🤖 AI Suggestions</h3>

        <ul className="space-y-3 text-gray-600">
          <li className="bg-gray-100 p-3 rounded-lg">
            ✔ Add more technical skills (React, Node.js, MongoDB, SQL).
          </li>
          <li className="bg-gray-100 p-3 rounded-lg">
            ✔ Mention internships or freelance experience.
          </li>
          <li className="bg-gray-100 p-3 rounded-lg">
            ✔ Add measurable project achievements with numbers.
          </li>
          <li className="bg-gray-100 p-3 rounded-lg">
            ✔ Include GitHub, LinkedIn and Portfolio links.
          </li>
          <li className="bg-gray-100 p-3 rounded-lg">
            ✔ Keep your resume within one page for better ATS ranking.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ATSScore;
