import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function CoverBannerUpload() {
  const [banner, setBanner] = useState(
    localStorage.getItem("coverBanner") || ""
  );

  useEffect(() => {
    const sync = () => setBanner(localStorage.getItem("coverBanner") || "");
    window.addEventListener("profileUpdated", sync);
    return () => window.removeEventListener("profileUpdated", sync);
  }, []);

  const handleBanner = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setBanner(reader.result);
      localStorage.setItem("coverBanner", reader.result);
      window.dispatchEvent(new Event("profileUpdated"));
      toast.success("Cover banner updated");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-5">Cover Banner</h2>

      <img
        src={
          banner ||
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
        }
        alt="Banner"
        className="w-full h-44 object-cover rounded-xl"
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleBanner}
        className="mt-5 w-full text-sm"
      />
    </div>
  );
}

export default CoverBannerUpload;
