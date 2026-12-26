import React from "react";

import ResumeUpload from "../components/resume/ResumeUpload";
import ResumeForm from "../components/resume/ResumeForm";
import ResumePreview from "../components/resume/ResumePreview";
import ATSScore from "../components/resume/ATSScore";
import DownloadResume from "../components/resume/DownloadResume";
import AIImprove from "../components/resume/AIImprove";

function Resume() {
  return (
    <div className="pt-28 bg-gray-50 min-h-screen pb-14">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold">My Resume</h1>

        <p className="text-gray-500 mt-2">
          Upload your resume or create one using AI.
        </p>

        {/* Upload & AI Builder */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <ResumeUpload />
          <ResumeForm />
        </div>

        {/* Preview & ATS */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <ResumePreview />
          <ATSScore />
        </div>

        <div className="mt-8">
          <AIImprove />
        </div>

        <div className="mt-6 bg-purple-50 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">🤖 AI will improve</h3>

          <ul className="list-disc ml-5 text-gray-600 space-y-1">
            <li>Professional Summary</li>
            <li>Technical Skills</li>
            <li>Projects Description</li>
            <li>Achievements</li>
            <li>ATS Score</li>
            <li>Grammar & Formatting</li>
          </ul>
        </div>

        {/* Download */}
        <div className="mt-8">
          <DownloadResume />
        </div>
      </div>
    </div>
  );
}

export default Resume;
