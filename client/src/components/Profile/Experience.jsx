import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import API from "../../api";

function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [form, setForm] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("experience")) || [];
    setExperiences(saved);
  }, []);

  const sync = (updated) => {
    setExperiences(updated);
    localStorage.setItem("experience", JSON.stringify(updated));
    window.dispatchEvent(new Event("profileUpdated"));
    if (localStorage.getItem("token")) {
      API.put("/users/profile", { experience: updated }).catch(() => {});
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.company || !form.position || !form.startDate) {
      toast.error("Please fill required fields");
      return;
    }

    const updated = [...experiences];
    if (editingIndex !== null) {
      updated[editingIndex] = form;
      setEditingIndex(null);
    } else {
      updated.push(form);
    }

    sync(updated);
    toast.success("Experience saved");
    setForm({
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      location: "",
      description: "",
    });
  };

  const handleEdit = (index) => {
    setForm(experiences[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    sync(experiences.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-5">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Experience</h2>
        <FaPlus className="text-blue-600" />
      </div>

      <div className="grid gap-3">
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={form.company}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          name="position"
          placeholder="Job Title"
          value={form.position}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="startDate"
            placeholder="Start Date"
            value={form.startDate}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />
          <input
            type="text"
            name="endDate"
            placeholder="End Date"
            value={form.endDate}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />
        </div>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <textarea
          rows="4"
          name="description"
          placeholder="Describe your work..."
          value={form.description}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white rounded-xl py-3 hover:bg-blue-700 cursor-pointer"
        >
          {editingIndex !== null ? "Update Experience" : "Add Experience"}
        </button>
      </div>

      <div className="mt-8 space-y-4">
        {experiences.length === 0 ? (
          <p className="text-gray-500">No experience added yet.</p>
        ) : (
          experiences.map((item, index) => (
            <div
              key={index}
              className="border rounded-2xl p-5 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="text-xl font-bold">{item.position}</h3>
                  <p className="text-blue-600 font-medium">{item.company}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.startDate} - {item.endDate || "Present"}
                  </p>
                  {item.location && (
                    <p className="text-gray-500 text-sm">📍 {item.location}</p>
                  )}
                  <p className="mt-3 text-gray-700">{item.description}</p>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => handleEdit(index)} className="cursor-pointer">
                    <FaEdit className="text-blue-600" />
                  </button>
                  <button onClick={() => handleDelete(index)} className="cursor-pointer">
                    <FaTrash className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Experience;
