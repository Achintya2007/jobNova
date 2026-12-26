import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../../api";

function ResumeForm() {
  const [step, setStep] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    skills: "",
    projects: "",
    certificates: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("resumeBuilder"));
    const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};
    if (saved) {
      setFormData((prev) => ({ ...prev, ...saved }));
    } else if (profile.name || profile.email) {
      setFormData((prev) => ({
        ...prev,
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
      }));
    }
  }, []);

  const questions = [
    {
      label: "👋 What's your Full Name?",
      field: "name",
      placeholder: "Enter your full name",
    },
    {
      label: "📧 Enter your Email",
      field: "email",
      placeholder: "example@gmail.com",
    },
    {
      label: "📱 Enter your Phone Number",
      field: "phone",
      placeholder: "9876543210",
    },
    {
      label: "🏫 College Name",
      field: "college",
      placeholder: "SAGE University",
    },
    {
      label: "🎓 Degree",
      field: "degree",
      placeholder: "B.Tech Data Analytics",
    },
    {
      label: "💻 Skills",
      field: "skills",
      placeholder: "React, Node.js, Python",
    },
    {
      label: "🚀 Projects",
      field: "projects",
      placeholder: "JobNova, Student Portal",
    },
    {
      label: "🏆 Certificates",
      field: "certificates",
      placeholder: "Google Data Analytics",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [questions[step].field]: e.target.value,
    });
  };

  const nextStep = () => {
    if (!formData[questions[step].field]?.trim()) {
      toast.error("Please fill this field");
      return;
    }

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("resumeBuilder", JSON.stringify(formData));
      window.dispatchEvent(new Event("resumeUpdated"));

      if (localStorage.getItem("token")) {
        API.put("/users/profile", { resumeData: formData }).catch(() => {});
      }

      toast.success("Resume generated! Check Preview & ATS Score below.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">AI Resume Builder</h2>

      <h3 className="text-lg font-semibold mb-4">{questions[step].label}</h3>

      <input
        type="text"
        value={formData[questions[step].field] || ""}
        onChange={handleChange}
        onKeyDown={(e) => e.key === "Enter" && nextStep()}
        placeholder={questions[step].placeholder}
        className="w-full border rounded-xl p-3 outline-none focus:border-blue-500"
      />

      <div className="flex gap-3 mt-6">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="px-6 border border-gray-300 rounded-xl py-3 font-medium hover:bg-gray-50 cursor-pointer"
          >
            Back
          </button>
        )}

        <button
          onClick={nextStep}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold cursor-pointer"
        >
          {step === questions.length - 1 ? "Generate Resume" : "Next"}
        </button>
      </div>

      <div className="mt-5 text-center text-gray-500">
        Step {step + 1} / {questions.length}
      </div>
    </div>
  );
}

export default ResumeForm;
