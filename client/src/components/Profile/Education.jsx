import React, { useEffect, useState } from "react";
import { FaGraduationCap, FaPlus, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import API from "../../api";

function Education() {
  const [education, setEducation] = useState([]);
  const [form, setForm] = useState({
    college: "",
    degree: "",
    year: "",
    cgpa: "",
  });

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    if (profile.education) {
      setEducation(profile.education);
    }
  }, []);

  const saveEducation = (data) => {
    setEducation(data);
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    profile.education = data;
    localStorage.setItem("jobnovaProfile", JSON.stringify(profile));
    window.dispatchEvent(new Event("profileUpdated"));

    if (localStorage.getItem("token")) {
      API.put("/users/profile", { education: data }).catch(() => {});
    }
  };

  const addEducation = () => {
    if (!form.college || !form.degree || !form.year) {
      toast.error("Please fill College, Degree and Passing Year");
      return;
    }

    saveEducation([...education, form]);
    setForm({ college: "", degree: "", year: "", cgpa: "" });
    toast.success("Education added");
  };

  const removeEducation = (index) => {
    const updated = education.filter((_, i) => i !== index);
    saveEducation(updated);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaGraduationCap className="text-blue-600 text-2xl" />
        <h2 className="text-2xl font-bold">Education</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="College Name"
          value={form.college}
          onChange={(e) => setForm({ ...form, college: e.target.value })}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="Degree"
          value={form.degree}
          onChange={(e) => setForm({ ...form, degree: e.target.value })}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="Passing Year"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="CGPA"
          value={form.cgpa}
          onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
          className="border rounded-xl p-3"
        />
      </div>

      <button
        onClick={addEducation}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 cursor-pointer"
      >
        <FaPlus />
        Add Education
      </button>

      <div className="space-y-4 mt-8">
        {education.length === 0 ? (
          <p className="text-gray-400">No Education Added</p>
        ) : (
          education.map((item, index) => (
            <div
              key={index}
              className="border rounded-xl p-5 flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-lg">{item.college}</h3>
                <p className="text-gray-600">{item.degree}</p>
                <p className="text-gray-500">{item.year}</p>
                {item.cgpa && (
                  <p className="text-blue-600">CGPA : {item.cgpa}</p>
                )}
              </div>

              <button
                onClick={() => removeEducation(index)}
                className="text-red-600 text-xl cursor-pointer"
              >
                <FaTrash />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Education;
