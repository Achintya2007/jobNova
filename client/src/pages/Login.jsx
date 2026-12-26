import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const res = await API.post("/users/login", {
        email: formData.email,
        password: formData.password,
      });

      const user = res.data.user;

      localStorage.setItem("jobnovaUser", JSON.stringify(user));
      localStorage.setItem("token", res.data.token);

      // Sync profile fields from user account if present
      const existingProfile =
        JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
      const syncedProfile = {
        ...existingProfile,
        name: user.username || existingProfile.name || "",
        email: user.email || existingProfile.email || "",
        headline: user.headline || existingProfile.headline || "",
        phone: user.phone || existingProfile.phone || "",
        location: user.location || existingProfile.location || "",
        about: user.about || existingProfile.about || "",
        skills: user.skills?.length ? user.skills : existingProfile.skills || [],
        education: user.education?.length
          ? user.education
          : existingProfile.education || [],
      };
      localStorage.setItem("jobnovaProfile", JSON.stringify(syncedProfile));

      if (user.experience?.length) {
        localStorage.setItem("experience", JSON.stringify(user.experience));
      }
      if (user.projects?.length) {
        localStorage.setItem("projects", JSON.stringify(user.projects));
      }
      if (user.certificates?.length) {
        localStorage.setItem("certificates", JSON.stringify(user.certificates));
      }
      if (user.socialLinks) {
        localStorage.setItem("socialLinks", JSON.stringify(user.socialLinks));
      }
      if (user.resumeData) {
        localStorage.setItem("resumeBuilder", JSON.stringify(user.resumeData));
      }

      window.dispatchEvent(new Event("profileUpdated"));
      toast.success(res.data.message || "Welcome back!");

      navigate(user.role === "recruiter" ? "/recruiter-dashboard" : "/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>

        <p className="text-gray-500 mb-6">
          Login to continue your job search journey.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3 font-semibold hover:opacity-95 transition disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-5 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-violet-600 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
