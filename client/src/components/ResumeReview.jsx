import React, { useRef, useState } from "react";
import { CheckCircle, Upload, FileText } from "lucide-react";

function ResumeReview() {
  const fileInputRef = useRef(null);

  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(85);

  const [checks, setChecks] = useState([
    { label: "ATS Friendly", status: true },
    { label: "Well Structured", status: true },
    { label: "Skills Matched", status: true },
    { label: "High Visibility", status: true },
  ]);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeFile(file);
    setLoading(true);

    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * 21) + 75;
      setScore(randomScore);

      setChecks([
        { label: "ATS Friendly", status: randomScore >= 76 },
        { label: "Well Structured", status: randomScore >= 80 },
        { label: "Skills Matched", status: randomScore >= 84 },
        { label: "High Visibility", status: randomScore >= 88 },
      ]);

      setLoading(false);
    }, 1500);
  };

  const degree = (score / 100) * 360;

  return (
    <div className="w-full rounded-3xl bg-gradient-to-r from-[#0d1237] via-[#16194f] to-[#28105e] px-6 py-8 md:px-10 md:py-10 text-white shadow-xl mt-8">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left */}
        <div className="flex-1 w-full">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            AI-Powered Resume Review
          </h2>

          <p className="text-sm md:text-base text-gray-300 max-w-md leading-6 mb-5">
            Upload your resume and get AI analysis, score, and job recommendations instantly.
          </p>

          <button
            onClick={handleUploadClick}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold hover:scale-[1.02] transition"
          >
            <Upload size={18} />
            Upload Resume
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFileChange}
          />

          {resumeFile && (
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-200 bg-white/10 px-4 py-2 rounded-xl w-fit">
              <FileText size={16} />
              <span className="truncate max-w-[250px]">{resumeFile.name}</span>
            </div>
          )}
        </div>

        {/* Center */}
        <div className="flex items-center justify-center">
          <div
            className="relative h-36 w-36 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(#22c55e 0deg, #3b82f6 ${degree}deg, rgba(255,255,255,0.12) ${degree}deg 360deg)`,
            }}
          >
            <div className="absolute h-28 w-28 rounded-full bg-[#151847]" />
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-3xl font-bold">{loading ? "..." : score}</span>
              <span className="text-sm text-gray-300 mt-1">
                {loading
                  ? "Analyzing"
                  : score >= 85
                  ? "Excellent"
                  : score >= 75
                  ? "Good"
                  : "Average"}
              </span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex-1 w-full max-w-xs">
          <div className="space-y-4">
            {checks.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className={`h-6 w-6 rounded-full flex items-center justify-center ${
                    item.status
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  <CheckCircle size={16} />
                </div>
                <span className="text-sm md:text-base text-gray-100">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeReview;