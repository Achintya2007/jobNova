import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaLock, FaBell, FaUserCog, FaSignOutAlt } from "react-icons/fa";
import API from "../api";

const Settings = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("jobnovaUser")) || null;
  const token = localStorage.getItem("token");

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPass, setSavingPass] = useState(false);

  const [prefs, setPrefs] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("jobnovaPreferences")) || {
        jobAlerts: true,
        applicationUpdates: true,
        recruiterMessages: true,
      }
    );
  });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please login first");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    setSavingPass(true);
    try {
      const res = await API.put("/users/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      toast.success(res.data.message || "Password updated!");
      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Password update failed");
    } finally {
      setSavingPass(false);
    }
  };

  const togglePref = (key) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    localStorage.setItem("jobnovaPreferences", JSON.stringify(updated));
    toast.success("Notification preference saved");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("jobnovaUser");
    localStorage.removeItem("jobnovaProfile");
    localStorage.removeItem("profilePhoto");
    window.dispatchEvent(new Event("profileUpdated"));
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div className="pt-28 bg-gray-100 min-h-screen pb-14">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Account Settings</h1>
          <p className="text-gray-500 mt-2">
            Manage your account security and notification preferences.
          </p>
        </div>

        {/* Account Info */}
        <div className="bg-white rounded-3xl shadow p-8">
          <div className="flex items-center gap-3 mb-5">
            <FaUserCog className="text-blue-600 text-2xl" />
            <h2 className="text-2xl font-bold">Account Details</h2>
          </div>

          {user ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {user.username || "User"}
                </p>
                <p className="text-gray-500">{user.email}</p>
                <span className="inline-block mt-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                  {user.role || "jobseeker"}
                </span>
              </div>

              <Link
                to="/edit-profile"
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Edit Profile
              </Link>
            </div>
          ) : (
            <p className="text-gray-500">
              Not logged in.{" "}
              <Link to="/login" className="text-blue-600 font-semibold">
                Login here
              </Link>
            </p>
          )}
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-3xl shadow p-8">
          <div className="flex items-center gap-3 mb-5">
            <FaBell className="text-purple-600 text-2xl" />
            <h2 className="text-2xl font-bold">Notifications</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                key: "jobAlerts",
                label: "Daily Job Alerts",
                desc: "Receive matching job recommendations based on your skills.",
              },
              {
                key: "applicationUpdates",
                label: "Application Status Updates",
                desc: "Get notified when a recruiter shortlists or updates your application.",
              },
              {
                key: "recruiterMessages",
                label: "Recruiter Messages",
                desc: "Allow verified recruiters to reach out regarding open roles.",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between border rounded-2xl p-4"
              >
                <div>
                  <h4 className="font-semibold text-gray-800">{item.label}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={prefs[item.key]}
                  onChange={() => togglePref(item.key)}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Change Password */}
        {token && (
          <div className="bg-white rounded-3xl shadow p-8">
            <div className="flex items-center gap-3 mb-5">
              <FaLock className="text-green-600 text-2xl" />
              <h2 className="text-2xl font-bold">Change Password</h2>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
              <input
                type="password"
                placeholder="Current Password"
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    currentPassword: e.target.value,
                  })
                }
                className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                required
              />
              <input
                type="password"
                placeholder="New Password (min 6 characters)"
                value={passwords.newPassword}
                onChange={(e) =>
                  setPasswords({ ...passwords, newPassword: e.target.value })
                }
                minLength={6}
                className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                required
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={passwords.confirmPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword: e.target.value,
                  })
                }
                minLength={6}
                className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
                required
              />
              <button
                type="submit"
                disabled={savingPass}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {savingPass ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        )}

        {/* Logout */}
        {token && (
          <div className="bg-white rounded-3xl shadow p-6 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-gray-900">Sign Out</h3>
              <p className="text-sm text-gray-500">
                Sign out of your JobNova session on this device.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-6 py-3 rounded-xl font-semibold cursor-pointer"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
