import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/icons/logo1.jpeg";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("jobnovaUser"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jobnovaUser");
    setUser(null);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="JobNova Logo"
            className="h-14 w-auto object-contain"
          />
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-[16px] font-medium text-gray-700">
          <li>
            <Link to="/" className="hover:text-blue-600 duration-300">
              Home
            </Link>
          </li>
          <li>
            <Link to="/jobs" className="hover:text-blue-600 duration-300">
              Jobs
            </Link>
          </li>
          <li>
            <Link to="/companies" className="hover:text-blue-600 duration-300">
              Companies
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-600 duration-300">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-600 duration-300">
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="font-medium text-gray-700">
                Hi, {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="font-medium text-gray-700 hover:text-blue-600 duration-300">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:shadow-lg duration-300">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;