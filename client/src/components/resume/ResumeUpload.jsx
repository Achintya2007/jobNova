import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function ResumeUpload() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const savedResume = JSON.parse(localStorage.getItem("resume"));

    if (savedResume) {
      setResume(savedResume);
    }
  }, []);

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please upload PDF only.");
      return;
    }

    const resumeData = {
      name: file.name,
      size: (file.size / 1024).toFixed(2),
      uploadedAt: new Date().toLocaleString(),
    };

    localStorage.setItem("resume", JSON.stringify(resumeData));

    setResume(resumeData);

    toast.success("Resume Uploaded Successfully");
  };

  const handleDelete = () => {
    localStorage.removeItem("resume");
    setResume(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">
        Upload Resume
      </h2>

      <p className="text-gray-500 mt-2 mb-6">
        Upload your resume in PDF format.
      </p>

      <input
        type="file"
        accept=".pdf"
        onChange={handleUpload}
        className="w-full border rounded-lg p-3"
      />

      {resume && (
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <h3 className="font-semibold">
            Uploaded Resume
          </h3>

          <p className="mt-2">
            📄 {resume.name}
          </p>

          <p className="text-sm text-gray-500">
            Size : {resume.size} KB
          </p>

          <p className="text-sm text-gray-500">
            Uploaded : {resume.uploadedAt}
          </p>

          <button
            onClick={handleDelete}
            className="mt-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Delete Resume
          </button>

        </div>
      )}

    </div>
  );
}

export default ResumeUpload;