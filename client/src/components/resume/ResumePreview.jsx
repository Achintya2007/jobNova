import React, { useEffect, useState } from "react";

function ResumePreview() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const load = () => {
      const data = JSON.parse(localStorage.getItem("resumeBuilder"));
      setResume(data || null);
    };
    load();
    window.addEventListener("resumeUpdated", load);
    return () => window.removeEventListener("resumeUpdated", load);
  }, []);

  if (!resume) {
    return (
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Resume Preview</h2>
        <div className="border rounded-xl p-10 text-center text-gray-400">
          No Resume Found — fill the builder above to preview your resume.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Resume Preview</h2>

      <div className="border rounded-xl p-8 space-y-4">
        <div>
          <h1 className="text-3xl font-bold">{resume.name}</h1>
          <p className="text-blue-600 font-semibold mt-1">
            Aspiring Software Developer
          </p>
        </div>

        <hr />

        {resume.summary && (
          <div>
            <h3 className="font-bold text-lg">Professional Summary</h3>
            <p className="text-gray-600 text-sm mt-1">{resume.summary}</p>
          </div>
        )}

        <div>
          <h3 className="font-bold text-lg">Contact</h3>
          <p>📧 {resume.email}</p>
          <p>📱 {resume.phone}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">Education</h3>
          <p>{resume.degree}</p>
          <p className="text-gray-600">{resume.college}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">Skills</h3>
          <p>{resume.skills}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">Projects</h3>
          <p>{resume.projects}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">Certificates</h3>
          <p>{resume.certificates}</p>
        </div>

        {resume.achievements && (
          <div>
            <h3 className="font-bold text-lg">Achievements</h3>
            <p className="text-gray-600 text-sm">{resume.achievements}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumePreview;
