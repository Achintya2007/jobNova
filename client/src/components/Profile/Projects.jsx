import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import API from "../../api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
    tech: "",
    github: "",
    live: "",
    description: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(saved);
  }, []);

  const sync = (updated) => {
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
    window.dispatchEvent(new Event("profileUpdated"));
    if (localStorage.getItem("token")) {
      API.put("/users/profile", { projects: updated }).catch(() => {});
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.name || !form.tech || !form.description) {
      toast.error("Please fill required fields");
      return;
    }

    const updated = [...projects];
    if (editingIndex !== null) {
      updated[editingIndex] = form;
      setEditingIndex(null);
    } else {
      updated.push(form);
    }

    sync(updated);
    toast.success("Project saved");
    setForm({ name: "", tech: "", github: "", live: "", description: "" });
  };

  const handleEdit = (index) => {
    setForm(projects[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    sync(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-5">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Projects</h2>
        <FaPlus className="text-blue-600" />
      </div>

      <div className="grid gap-3">
        <input
          type="text"
          name="name"
          placeholder="Project Name"
          value={form.name}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          name="tech"
          placeholder="Tech Stack (React, Node, MongoDB)"
          value={form.tech}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="url"
          name="github"
          placeholder="GitHub Link"
          value={form.github}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <input
          type="url"
          name="live"
          placeholder="Live Demo Link"
          value={form.live}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <textarea
          rows="4"
          name="description"
          placeholder="Project Description"
          value={form.description}
          onChange={handleChange}
          className="border rounded-xl p-3"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 cursor-pointer"
        >
          {editingIndex !== null ? "Update Project" : "Add Project"}
        </button>
      </div>

      <div className="mt-8 space-y-5">
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects added yet.</p>
        ) : (
          projects.map((item, index) => (
            <div
              key={index}
              className="border rounded-2xl p-5 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-blue-600 mt-1">{item.tech}</p>
                  <p className="text-gray-600 mt-3">{item.description}</p>

                  <div className="flex gap-6 mt-4">
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-gray-700 hover:text-black"
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    )}
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                      >
                        <FaExternalLinkAlt />
                        Live Demo
                      </a>
                    )}
                  </div>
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

export default Projects;
