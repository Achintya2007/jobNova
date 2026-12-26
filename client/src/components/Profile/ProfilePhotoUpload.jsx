import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function ProfilePhotoUpload() {
  const [image, setImage] = useState(
    localStorage.getItem("profilePhoto") || ""
  );

  useEffect(() => {
    const sync = () => setImage(localStorage.getItem("profilePhoto") || "");
    window.addEventListener("profileUpdated", sync);
    return () => window.removeEventListener("profileUpdated", sync);
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      localStorage.setItem("profilePhoto", reader.result);
      window.dispatchEvent(new Event("profileUpdated"));
      toast.success("Profile photo updated");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Profile Photo</h2>

      <div className="flex flex-col items-center">
        <img
          src={
            image ||
            "https://ui-avatars.com/api/?name=User&background=2563eb&color=fff&size=200"
          }
          alt="Profile"
          className="w-36 h-36 rounded-full object-cover border-4 border-blue-600"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="mt-6 w-full text-sm"
        />
      </div>
    </div>
  );
}

export default ProfilePhotoUpload;
