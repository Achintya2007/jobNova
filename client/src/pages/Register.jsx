import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "jobseeker",
    companyName: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/users/register", {
        username: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        companyName: formData.role === "recruiter" ? formData.companyName : "",
      });

      const user = res.data.user;

      localStorage.setItem("jobnovaUser", JSON.stringify(user));
      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "jobnovaProfile",
        JSON.stringify({
          name: user.username,
          email: user.email,
          headline:
            user.role === "recruiter" ? "Recruiter" : "Aspiring Developer",
        })
      );

      window.dispatchEvent(new Event("profileUpdated"));
      toast.success(res.data.message || "Registered successfully!");

      navigate(user.role === "recruiter" ? "/recruiter-dashboard" : "/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 mb-6">
          Register and start applying or hiring on JobNova.
        </p>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, role: "jobseeker" })}
            className={`py-2.5 rounded-xl font-medium border transition cursor-pointer ${
              formData.role === "jobseeker"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-50 text-gray-700 border-gray-200"
            }`}
          >
            Job Seeker
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, role: "recruiter" })}
            className={`py-2.5 rounded-xl font-medium border transition cursor-pointer ${
              formData.role === "recruiter"
                ? "bg-purple-600 text-white border-purple-600"
                : "bg-gray-50 text-gray-700 border-gray-200"
            }`}
          >
            Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
            required
          />

          {formData.role === "recruiter" && (
            <input
              type="text"
              name="companyName"
              placeholder="Company Name (e.g. TCS, Startup)"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password (min 6 chars)"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 font-semibold hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
