// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiStar } from "react-icons/fi";
import { useAppContext } from "../context/AppContext"; // use AppContext

import {
  assets,
  menuLinks,
  officerMenuLinks,
  workerMenuLinks,
} from "../assets/assets";

const Navbar = ({ setShowLogin }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { user, logout } = useAppContext(); // get user and logout from context
  const navigate = useNavigate();
  const location = useLocation();

  // Choose links to render based on user role
  const linksToRender = user
    ? user.role === "officer"
      ? officerMenuLinks
      : workerMenuLinks
    : menuLinks;

  // Smooth scroll or navigate
  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: href } });
      } else {
        // Always scroll to section, even when already on home page
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  const handleLogoClick = () => navigate("/");

  return (
    <>
      <nav className="w-full bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={handleLogoClick}
          >
            <img src={assets.logo} alt="CivicFix Logo" className="h-10 w-10" />
            <span className="text-gray-900 font-bold text-xl">CivicFix</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 items-center">
            {linksToRender.map((link) =>
              link.path.startsWith("#") ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className="text-gray-800 hover:text-blue-600 transition"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-800 hover:text-blue-600 transition"
                  onClick={() => handleNavClick(null, link.path)}
                >
                  {link.name}
                </Link>
              )
            )}

            {user ? (
              <div className="flex items-center space-x-4 ml-4">
                {/* citizen role removed */}

                <button
                  onClick={() => {
                    if (setShowLogin) setShowLogin(false);
                    logout();
                  }}
                  className="px-4 py-2 rounded-2xl bg-red-500 text-white hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin && setShowLogin(true)}
                className="px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              <svg
                className="w-6 h-6 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg px-6 pt-2 pb-4 space-y-2">
            {linksToRender.map((link) =>
              link.path.startsWith("#") ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className="block text-gray-800 hover:text-blue-600 transition"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-gray-800 hover:text-blue-600 transition"
                  onClick={() => handleNavClick(null, link.path)}
                >
                  {link.name}
                </Link>
              )
            )}

            {user ? (
              <div className="flex flex-col space-y-2 mt-2">
                {/* citizen role removed */}
                <button
                  onClick={() => {
                    if (setShowLogin) setShowLogin(false);
                    logout();
                  }}
                  className="px-4 py-2 rounded-2xl bg-red-500 text-white hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin && setShowLogin(true)}
                className="px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Login
              </button>
            )}
          </div>
        )}

        {/* Login Modal now controlled from App.jsx */}
      </nav>
    </>
  );
};

export default Navbar;
