import React, { useEffect, useState } from "react";
import { MdLocationOn } from "react-icons/md";
import { FiMail } from "react-icons/fi";
import { FaPhoneAlt, FaCamera } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function ProfileHeader() {
  const [profile, setProfile] = useState({});
  const [photo, setPhoto] = useState(localStorage.getItem("profilePhoto") || "");
  const [banner, setBanner] = useState(localStorage.getItem("coverBanner") || "");

  useEffect(() => {
    const load = () => {
      const p = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
      const u = JSON.parse(localStorage.getItem("jobnovaUser")) || {};
      setProfile({
        ...u,
        ...p,
        name: p.name || u.username || "",
        email: p.email || u.email || "",
      });
      setPhoto(localStorage.getItem("profilePhoto") || "");
      setBanner(localStorage.getItem("coverBanner") || "");
    };

    load();
    window.addEventListener("profileUpdated", load);
    return () => window.removeEventListener("profileUpdated", load);
  }, []);

  const changeProfilePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("profilePhoto", reader.result);
      setPhoto(reader.result);
      window.dispatchEvent(new Event("profileUpdated"));
      toast.success("Profile photo updated");
    };
    reader.readAsDataURL(file);
  };

  const changeBanner = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("coverBanner", reader.result);
      setBanner(reader.result);
      window.dispatchEvent(new Event("profileUpdated"));
      toast.success("Cover banner updated");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Banner */}
      <div className="relative h-64">
        <img
          src={
            banner ||
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
          }
          alt="Banner"
          className="w-full h-full object-cover"
        />

        <label className="absolute top-5 right-5 bg-white p-3 rounded-full shadow-lg cursor-pointer hover:scale-110 transition">
          <FaCamera className="text-blue-600 text-lg" />
          <input hidden type="file" accept="image/*" onChange={changeBanner} />
        </label>
      </div>

      <div className="px-8 pb-8">
        <div className="-mt-10 flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10">
          {/* Left */}
          <div className="flex flex-col md:flex-row items-center md:items-start flex-1">
            {/* Profile Photo */}
            <div className="relative flex-shrink-0">
              <img
                src={
                  photo ||
                  profile.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    profile.name || "User"
                  )}&background=2563eb&color=fff`
                }
                alt="Profile"
                className="w-36 h-36 rounded-full border-4 border-white shadow-xl object-cover"
              />

              <label className="absolute bottom-2 right-2 bg-blue-600 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition">
                <FaCamera />
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={changeProfilePhoto}
                />
              </label>
            </div>

            {/* User Info */}
            <div className="md:ml-8 mt-8 md:mt-24 flex-1">
              <h1 className="text-4xl font-bold">
                {profile.name || "Your Name"}
              </h1>

              <p className="text-xl text-blue-600 mt-2">
                {profile.headline || "Frontend Developer"}
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 text-gray-600">
                <div className="flex items-center gap-2">
                  <MdLocationOn />
                  <span>{profile.location || "Location"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FiMail />
                  <span>{profile.email || "Email"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaPhoneAlt />
                  <span>{profile.phone || "Phone"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end lg:mt-20">
            <Link to="/edit-profile">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-10 py-3 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 whitespace-nowrap cursor-pointer">
                ✏️ Edit Profile
              </button>
            </Link>
          </div>
        </div>

        {/* About */}
        <div className="mt-10 border-t pt-8">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="text-gray-600 leading-8 mt-4">
            {profile.about ||
              "Write a professional summary about yourself. Mention your skills, achievements and career objective."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
