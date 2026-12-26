import { Link } from "react-router-dom";
import {
  FaBullseye,
  FaEye,
  FaSearch,
  FaShieldAlt,
  FaUserShield,
  FaFileAlt,
  FaChartLine,
  FaLock,
} from "react-icons/fa";

function About() {
  return (
    <div className="pt-28 bg-gray-50 min-h-screen">

        {/* Hero Section */}

        <section className="max-w-7xl mx-auto px-6 py-16 text-center">

          <h1 className="text-5xl font-extrabold text-gray-900">

            About <span className="text-blue-600">JobNova</span>

          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-4xl mx-auto leading-8">

            JobNova is an AI-powered recruitment platform that connects
            talented job seekers with trusted companies.

            Our mission is to make hiring smarter, faster and safer using
            Artificial Intelligence.

            From AI Resume Builder to ATS Resume Checker and Fraud Detection,
            JobNova helps candidates find genuine opportunities while ensuring
            companies complete a strict verification process before hiring.

          </p>

        </section>



        {/* Mission & Vision */}

        <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaBullseye className="text-5xl text-blue-600 mb-5" />

            <h2 className="text-2xl font-bold mb-4">

              Our Mission

            </h2>

            <p className="text-gray-600 leading-8">

              Our mission is to revolutionize the recruitment process using
              Artificial Intelligence.

              We help candidates discover genuine job opportunities while
              providing recruiters with verified and qualified talent.

            </p>

          </div>



          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaEye className="text-5xl text-purple-600 mb-5" />

            <h2 className="text-2xl font-bold mb-4">

              Our Vision

            </h2>

            <p className="text-gray-600 leading-8">

              Our vision is to become India's most trusted AI-powered hiring
              platform where every company is verified and every candidate gets
              equal opportunities to build a successful career.

            </p>

          </div>

        </section>



        {/* AI Features */}

        <section className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center mb-14">

            AI Powered Features

          </h2>

          <div className="grid md:grid-cols-3 gap-8">

                     {/* AI Resume Builder */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">

              <FaFileAlt className="text-5xl text-blue-600 mb-5" />

              <h3 className="text-2xl font-bold mb-4">
                AI Resume Builder
              </h3>

              <p className="text-gray-600 leading-7">
                Don't have a resume? No problem! Our AI Resume Builder creates
                a professional resume by asking simple questions like your
                education, skills, projects, internships, certifications and
                experience.
              </p>

            </div>

            {/* ATS Resume Checker */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">

              <FaChartLine className="text-5xl text-green-600 mb-5" />

              <h3 className="text-2xl font-bold mb-4">
                ATS Resume Checker
              </h3>

              <p className="text-gray-600 leading-7">
                Before applying for any job, JobNova analyzes your resume using
                ATS technology and provides suggestions to improve keywords,
                formatting and overall ATS score.
              </p>

            </div>

            {/* Fraud Detection */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-300">

              <FaUserShield className="text-5xl text-red-500 mb-5" />

              <h3 className="text-2xl font-bold mb-4">
                AI Fraud Detection
              </h3>

              <p className="text-gray-600 leading-7">
                Our Artificial Intelligence automatically detects suspicious
                recruiters, fake job postings, scam companies and unusual
                hiring activities to keep candidates safe.
              </p>

            </div>

          </div>

        </section>





        {/* Company Verification */}

        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-white">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center">
              100% Verified Companies
            </h2>

            <p className="text-center mt-5 text-lg max-w-3xl mx-auto">

              Every company on JobNova must complete a strict verification
              process before posting jobs. This helps candidates apply with
              confidence and protects them from fake recruiters.

            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-14">

              <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-xl">

                <FaShieldAlt className="text-5xl text-blue-600 mb-6" />

                <h3 className="text-2xl font-bold mb-5">
                  Company Verification
                </h3>

                <ul className="space-y-4 text-gray-600">

                  <li>✅ Business Registration Verification</li>

                  <li>✅ GST & Company Documents</li>

                  <li>✅ Recruiter Identity Verification</li>

                  <li>✅ Official Company Email Verification</li>

                  <li>✅ Website & Social Presence Check</li>

                  <li>✅ AI Risk Analysis</li>

                  <li>✅ Manual Review by Admin Team</li>

                </ul>

              </div>

              <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-xl">

                <FaLock className="text-5xl text-green-600 mb-6" />

                <h3 className="text-2xl font-bold mb-5">
                  Safe Hiring Experience
                </h3>

                <p className="text-gray-600 leading-8">

                  Our AI continuously monitors recruiter behavior and company
                  activities. If any suspicious activity is detected, JobNova
                  immediately flags the account for review and temporarily
                  restricts job postings until verification is completed.

                </p>

              </div>

            </div>

          </div>

        </section>

                {/* Why Choose JobNova */}

        <section className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose JobNova?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <FaSearch className="text-5xl text-blue-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-3">
                Smart Job Search
              </h3>

              <p className="text-gray-600">
                Search jobs using AI-powered recommendations based on your skills.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <FaShieldAlt className="text-5xl text-green-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-3">
                Verified Companies
              </h3>

              <p className="text-gray-600">
                Every recruiter is verified before posting any job.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <FaFileAlt className="text-5xl text-purple-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-3">
                AI Resume Builder
              </h3>

              <p className="text-gray-600">
                Build a professional ATS-friendly resume in just a few minutes.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <FaUserShield className="text-5xl text-red-500 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-3">
                Fraud Protection
              </h3>

              <p className="text-gray-600">
                AI detects fake recruiters and suspicious job postings automatically.
              </p>

            </div>

          </div>

        </section>





        {/* How It Works */}

        <section className="bg-white py-20">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-14">
              How JobNova Works
            </h2>

            <div className="grid md:grid-cols-4 gap-8 text-center">

              <div>
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 mx-auto">
                  1
                </div>

                <h3 className="font-bold text-xl mt-6">
                  Register
                </h3>

                <p className="text-gray-600 mt-3">
                  Create your free JobNova account.
                </p>
              </div>

              <div>

                <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center text-3xl font-bold text-purple-600 mx-auto">
                  2
                </div>

                <h3 className="font-bold text-xl mt-6">
                  Build Resume
                </h3>

                <p className="text-gray-600 mt-3">
                  Use AI Resume Builder if you don't have a resume.
                </p>

              </div>

              <div>

                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-3xl font-bold text-green-600 mx-auto">
                  3
                </div>

                <h3 className="font-bold text-xl mt-6">
                  Apply
                </h3>

                <p className="text-gray-600 mt-3">
                  Apply only to verified companies.
                </p>

              </div>

              <div>

                <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-3xl font-bold text-orange-600 mx-auto">
                  4
                </div>

                <h3 className="font-bold text-xl mt-6">
                  Get Hired
                </h3>

                <p className="text-gray-600 mt-3">
                  Start your dream career with confidence.
                </p>

              </div>

            </div>

          </div>

        </section>





        {/* Statistics */}

        <section className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-blue-600">10K+</h2>
              <p className="mt-3 text-gray-600">Jobs Available</p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-green-600">500+</h2>
              <p className="mt-3 text-gray-600">Verified Companies</p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-purple-600">50K+</h2>
              <p className="mt-3 text-gray-600">Job Seekers</p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-red-500">99%</h2>
              <p className="mt-3 text-gray-600">Fraud Detection</p>
            </div>

          </div>

        </section>





        {/* CTA */}

        <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-20 text-white text-center">

          <div className="max-w-4xl mx-auto px-6">

            <h2 className="text-5xl font-bold">
              Start Your Career with AI 🚀
            </h2>

            <p className="mt-6 text-lg leading-8">

              Join JobNova and experience AI-powered hiring, verified
              companies, resume building, ATS analysis, and fraud detection —
              all in one smart platform.

            </p>

            <Link to="/jobs">
              <button className="mt-10 bg-white text-blue-600 px-10 py-4 rounded-xl font-bold hover:scale-105 transition duration-300 cursor-pointer">
                Explore Jobs
              </button>
            </Link>

          </div>

        </section>

      </div>
  );
}

export default About;