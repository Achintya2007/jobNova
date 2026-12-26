import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaTachometerAlt,
  FaSignOutAlt,
  FaFileAlt,
  FaHeart,
  FaCog,
  FaBars,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import toast from "react-hot-toast";
import logo from "../assets/icons/logo1.jpeg";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const loadUser = () => {
      const loginUser = JSON.parse(localStorage.getItem("jobnovaUser")) || {};
      const profile = JSON.parse(localStorage.getItem("jobnovaProfile")) || {};

      const mergedUser = {
        ...loginUser,
        ...profile,
      };

      const hasSession =
        localStorage.getItem("token") ||
        Object.keys(loginUser).length > 0;

      setUser(hasSession ? mergedUser : null);
    };

    loadUser();
    window.addEventListener("profileUpdated", loadUser);

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("profileUpdated", loadUser);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("jobnovaUser");
    localStorage.removeItem("jobnovaProfile");
    localStorage.removeItem("profilePhoto");
    setUser(null);
    setOpenMenu(false);
    setMobileOpen(false);
    window.dispatchEvent(new Event("profileUpdated"));
    toast.success("Logged out successfully");
    navigate("/");
  };

  const displayName = user?.name || user?.username || "User";

  const profileImage =
    localStorage.getItem("profilePhoto") ||
    user?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      displayName
    )}&background=2563eb&color=fff`;

  const navLinkClass = (path) =>
    location.pathname === path
      ? "text-blue-600 font-semibold"
      : "hover:text-blue-600 transition";

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <img src={logo} alt="JobNova" className="h-12 md:h-14 object-contain" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li>
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/jobs" className={navLinkClass("/jobs")}>
              Jobs
            </Link>
          </li>
          <li>
            <Link to="/companies" className={navLinkClass("/companies")}>
              Companies
            </Link>
          </li>
          <li>
            <Link to="/resume" className={navLinkClass("/resume")}>
              Resume
            </Link>
          </li>
          <li>
            <Link to="/about" className={navLinkClass("/about")}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="flex items-center gap-3 cursor-pointer"
              >
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover border-2 border-blue-500"
                />

                <div className="text-left hidden sm:block">
                  <h4 className="font-semibold text-gray-900 leading-tight">
                    {displayName}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {user?.headline ||
                      (user?.role === "recruiter" ? "Recruiter" : "Job Seeker")}
                  </p>
                </div>

                <FaChevronDown
                  className={`text-gray-600 duration-300 ${
                    openMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu && (
                <div className="absolute right-0 mt-4 w-72 bg-white rounded-2xl shadow-2xl border overflow-hidden z-50">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-5 text-white">
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-16 h-16 rounded-full object-cover border-4 border-white mb-3"
                    />
                    <h3 className="font-bold text-lg">{displayName}</h3>
                    <p className="text-sm opacity-90">{user?.email || "No Email"}</p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-100"
                  >
                    <FaUser className="text-blue-600" />
                    My Profile
                  </Link>

                  <Link
                    to="/resume"
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-100"
                  >
                    <FaFileAlt className="text-green-600" />
                    My Resume
                  </Link>

                  <Link
                    to="/saved-jobs"
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-100"
                  >
                    <FaHeart className="text-pink-600" />
                    Saved Jobs
                  </Link>

                  <Link
                    to={
                      user.role === "recruiter"
                        ? "/recruiter-dashboard"
                        : "/dashboard"
                    }
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-100"
                  >
                    <FaTachometerAlt className="text-purple-600" />
                    Dashboard
                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-100"
                  >
                    <FaCog className="text-gray-600" />
                    Settings
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-red-50 text-red-600 border-t cursor-pointer"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <Link to="/login">
                <button className="hover:text-blue-600 font-medium px-3 py-2 cursor-pointer">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg font-medium hover:opacity-95 transition cursor-pointer">
                  Register
                </button>
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-2xl text-gray-700 p-2"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-3 shadow-lg">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            Home
          </Link>
          <Link to="/jobs" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            Jobs
          </Link>
          <Link to="/companies" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            Companies
          </Link>
          <Link to="/resume" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            Resume
          </Link>
          <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            About
          </Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-1.5 text-gray-700 font-medium">
            Contact
          </Link>
          {!user && (
            <div className="flex gap-3 pt-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center border border-blue-600 text-blue-600 py-2 rounded-lg font-medium">
                Login
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
