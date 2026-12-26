import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../../api";

function ProfileForm() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    about: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedProfile =
      JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    const savedUser = JSON.parse(localStorage.getItem("jobnovaUser")) || {};

    setProfile({
      name: savedProfile.name || savedUser.username || "",
      headline: savedProfile.headline || savedUser.headline || "",
      email: savedProfile.email || savedUser.email || "",
      phone: savedProfile.phone || savedUser.phone || "",
      location: savedProfile.location || savedUser.location || "",
      about: savedProfile.about || savedUser.about || "",
    });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setSaving(true);
    const existingProfile =
      JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    const updatedProfile = { ...existingProfile, ...profile };

    localStorage.setItem("jobnovaProfile", JSON.stringify(updatedProfile));

    const existingUser = JSON.parse(localStorage.getItem("jobnovaUser")) || {};
    localStorage.setItem(
      "jobnovaUser",
      JSON.stringify({
        ...existingUser,
        ...profile,
        username: profile.name || existingUser.username,
      })
    );

    const token = localStorage.getItem("token");
    if (token) {
      try {
        await API.put("/users/profile", {
          username: profile.name,
          headline: profile.headline,
          phone: profile.phone,
          location: profile.location,
          about: profile.about,
        });
      } catch (err) {
        console.error(err);
      }
    }

    window.dispatchEvent(new Event("profileUpdated"));
    toast.success("Profile Saved Successfully!");
    setSaving(false);
    navigate("/profile");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-3xl font-bold mb-8">Edit Profile</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={profile.name}
          onChange={handleChange}
          className="border rounded-xl p-3 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          name="headline"
          placeholder="Professional Headline"
          value={profile.headline}
          onChange={handleChange}
          className="border rounded-xl p-3 outline-none focus:border-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
          className="border rounded-xl p-3 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={profile.phone}
          onChange={handleChange}
          className="border rounded-xl p-3 outline-none focus:border-blue-500"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={profile.location}
          onChange={handleChange}
          className="border rounded-xl p-3 outline-none focus:border-blue-500"
        />
      </div>

      <textarea
        name="about"
        placeholder="Write About Yourself..."
        value={profile.about}
        onChange={handleChange}
        rows={6}
        className="border rounded-xl p-3 w-full mt-6 outline-none focus:border-blue-500"
      />

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-8 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl text-lg font-semibold cursor-pointer hover:opacity-95 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </div>
  );
}

export default ProfileForm;
