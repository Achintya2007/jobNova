import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0B1635] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Job<span className="text-blue-400">Nova</span>
          </h2>
          <p className="text-sm text-gray-400 mt-3 leading-6">
            Connecting students, freshers, and experienced professionals with verified companies across India.
          </p>
          <div className="flex gap-4 mt-5 text-xl">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-400 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/jobs" className="hover:text-white transition">
                Browse Jobs
              </Link>
            </li>
            <li>
              <Link to="/companies" className="hover:text-white transition">
                Top Companies
              </Link>
            </li>
            <li>
              <Link to="/resume" className="hover:text-white transition">
                Resume Builder
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Account</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/profile" className="hover:text-white transition">
                My Profile
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-white transition">
                Candidate Dashboard
              </Link>
            </li>
            <li>
              <Link to="/recruiter-dashboard" className="hover:text-white transition">
                Recruiter Dashboard
              </Link>
            </li>
            <li>
              <Link to="/saved-jobs" className="hover:text-white transition">
                Saved Jobs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-blue-400" />
              <span>support@jobnova.com</span>
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-400" />
              <span>Bhopal, Madhya Pradesh, India</span>
            </li>
            <li>
              <Link to="/contact" className="text-blue-400 hover:underline">
                Get in touch →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} JobNova. Built for smarter hiring.
      </div>
    </footer>
  );
}

export default Footer;
