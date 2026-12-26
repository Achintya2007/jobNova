import React from "react";
import jsPDF from "jspdf";
import toast from "react-hot-toast";

function DownloadResume() {
  const downloadPDF = () => {
    const data = JSON.parse(localStorage.getItem("resumeBuilder"));

    if (!data) {
      toast.error("Please create your resume first");
      return;
    }

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(22);
    doc.text(data.name || "Your Name", 20, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(data.email || "", 20, y);
    y += 8;
    doc.text(data.phone || "", 20, y);
    y += 15;

    doc.setFontSize(16);
    doc.text("Education", 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`${data.degree || ""} - ${data.college || ""}`, 20, y);
    y += 15;

    doc.setFontSize(16);
    doc.text("Skills", 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(data.skills || "", 170), 20, y);
    y += 18;

    doc.setFontSize(16);
    doc.text("Projects", 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(data.projects || "", 170), 20, y);
    y += 18;

    doc.setFontSize(16);
    doc.text("Certificates", 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(data.certificates || "", 170), 20, y);
    y += 18;

    if (data.summary) {
      doc.setFontSize(16);
      doc.text("Professional Summary", 20, y);
      y += 8;
      doc.setFontSize(12);
      const lines = doc.splitTextToSize(data.summary, 170);
      doc.text(lines, 20, y);
      y += lines.length * 7 + 8;
    }

    if (data.achievements) {
      doc.setFontSize(16);
      doc.text("Achievements", 20, y);
      y += 8;
      doc.setFontSize(12);
      const lines = doc.splitTextToSize(data.achievements, 170);
      doc.text(lines, 20, y);
    }

    doc.save(`${(data.name || "JobNova").replace(/\s+/g, "_")}_Resume.pdf`);
    toast.success("Resume PDF downloaded!");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-3">Download Resume</h2>
      <p className="text-gray-500 mb-6">
        Download your ATS Friendly Resume in PDF.
      </p>

      <button
        onClick={downloadPDF}
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold cursor-pointer"
      >
        📄 Download PDF
      </button>
    </div>
  );
}

export default DownloadResume;
