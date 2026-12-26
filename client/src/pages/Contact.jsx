import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaPaperPlane,
  FaShieldAlt,
  FaRobot,
  FaBriefcase,
} from "react-icons/fa";
import API from "../api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill Name, Email and Message");
      return;
    }

    setSending(true);
    try {
      const res = await API.post("/contact", form);
      toast.success(res.data.message || "Message sent!");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error("Please enter your email");
      return;
    }

    try {
      const res = await API.post("/contact/newsletter", {
        email: newsletterEmail,
      });
      toast.success(res.data.message || "Subscribed!");
      setNewsletterEmail("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Subscription failed");
    }
  };

  return (
    <div className="pt-28 bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Contact JobNova</h1>
          <p className="mt-5 text-lg max-w-2xl mx-auto">
            Have questions, feedback, or need support? Our team is here to help
            job seekers and recruiters.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-500"
                required
              ></textarea>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:scale-[1.01] transition duration-300 flex justify-center items-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                <FaPaperPlane />
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-blue-600 text-xl" />
                  <span>support@jobnova.com</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaPhoneAlt className="text-blue-600 text-xl" />
                  <span>+91 9153*******</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  <span>Bhopal, Madhya Pradesh, India</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaClock className="text-blue-600 text-xl" />
                  <span>Mon - Sat | 9:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-5">Follow Us</h3>

              <div className="flex gap-5 text-3xl">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <FaLinkedin className="hover:text-blue-600 cursor-pointer duration-300" />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  <FaGithub className="hover:text-black cursor-pointer duration-300" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <FaInstagram className="hover:text-pink-500 cursor-pointer duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why JobNova */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-4xl font-bold text-center mb-10">
          Why Contact JobNova?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaBriefcase className="text-5xl text-blue-600 mx-auto mb-5" />
            <h3 className="font-bold text-xl">Employer Support</h3>
            <p className="text-gray-500 mt-3">
              Help with job posting and hiring.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaRobot className="text-5xl text-purple-600 mx-auto mb-5" />
            <h3 className="font-bold text-xl">AI Career Help</h3>
            <p className="text-gray-500 mt-3">
              Resume review and career guidance.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaShieldAlt className="text-5xl text-green-600 mx-auto mb-5" />
            <h3 className="font-bold text-xl">Fraud Reporting</h3>
            <p className="text-gray-500 mt-3">
              Report fake companies and recruiters.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaEnvelope className="text-5xl text-red-500 mx-auto mb-5" />
            <h3 className="font-bold text-xl">24/7 Support</h3>
            <p className="text-gray-500 mt-3">
              Our team is always ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-4xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-5">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold text-lg">How do I apply for a job?</h3>
            <p className="text-gray-500 mt-2">
              Register, upload or build your resume and click Apply Now.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold text-lg">Is JobNova free?</h3>
            <p className="text-gray-500 mt-2">
              Yes. Job seekers can use JobNova completely free.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold text-lg">Are companies verified?</h3>
            <p className="text-gray-500 mt-2">
              Yes. Every recruiter goes through a verification process before
              posting jobs.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold">Stay Updated</h2>
          <p className="mt-4">
            Get the latest jobs and career updates directly in your inbox.
          </p>

          <form
            onSubmit={handleNewsletter}
            className="flex mt-8 bg-white rounded-xl overflow-hidden"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-5 py-4 text-black outline-none"
              required
            />

            <button
              type="submit"
              className="bg-black hover:bg-gray-900 px-8 text-white font-medium cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
