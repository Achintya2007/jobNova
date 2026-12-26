import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaExternalLinkAlt, FaAward } from "react-icons/fa";
import toast from "react-hot-toast";
import API from "../../api";

function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [form, setForm] = useState({
    name: "",
    organization: "",
    date: "",
    link: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("certificates")) || [];
    setCertificates(saved);
  }, []);

  const sync = (updated) => {
    setCertificates(updated);
    localStorage.setItem("certificates", JSON.stringify(updated));
    window.dispatchEvent(new Event("profileUpdated"));
    if (localStorage.getItem("token")) {
      API.put("/users/profile", { certificates: updated }).catch(() => {});
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.name || !form.organization || !form.date) {
      toast.error("Please fill all required fields");
      return;
    }

    const updated = [...certificates];
    if (editingIndex !== null) {
      updated[editingIndex] = form;
      setEditingIndex(null);
    } else {
      updated.push(form);
    }

    sync(updated);
    toast.success("Certificate saved");
    setForm({ name: "", organization: "", date: "", link: "" });
  };

  const handleEdit = (index) => {
    setForm(certificates[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    sync(certificates.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-5">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Certificates</h2>
        <FaPlus className="text-blue-600" />
      </div>

      <div className="grid gap-3">
        <input
          type="text"
          name="name"
          placeholder="Certificate Name"
          value={form.name}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          name="organization"
          placeholder="Issuing Organization"
          value={form.organization}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="url"
          name="link"
          placeholder="Certificate URL"
          value={form.link}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 cursor-pointer"
        >
          {editingIndex !== null ? "Update Certificate" : "Add Certificate"}
        </button>
      </div>

      <div className="mt-8 space-y-5">
        {certificates.length === 0 ? (
          <p className="text-gray-500">No certificates added yet.</p>
        ) : (
          certificates.map((item, index) => (
            <div
              key={index}
              className="border rounded-2xl p-5 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <FaAward className="text-yellow-500" />
                    <h3 className="text-xl font-bold">{item.name}</h3>
                  </div>
                  <p className="text-blue-600 mt-2">{item.organization}</p>
                  <p className="text-gray-500 mt-1">Issued: {item.date}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-blue-600 mt-3 hover:text-blue-800"
                    >
                      <FaExternalLinkAlt />
                      View Certificate
                    </a>
                  )}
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

export default Certificates;
