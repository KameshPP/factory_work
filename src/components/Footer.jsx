import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 py-12 grid md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div className="space-y-4">
          <img src={assets.logo} alt="CivicFix Logo" className="h-10" />
          <p className="text-gray-400">
            CivicFix helps citizens report and track civic issues in real-time, making our cities cleaner, safer, and more responsive.
          </p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3 uppercase">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white transition">Home</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Report Issue</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">My Complaints</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">About Us</a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-3 uppercase">Resources</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white transition">Help Center</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3 uppercase">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>123 Civic Street</li>
            <li>Chennai, India</li>
            <li>+91 9345669304</li>
            <li>info@civicfix.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-4 text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
        <p>© {new Date().getFullYear()} CivicFix. All rights reserved.</p>
        <ul className="flex space-x-4 mt-2 md:mt-0">
          <li>
            <a href="#" className="hover:text-white transition">Privacy</a>
          </li>
          <li>|</li>
          <li>
            <a href="#" className="hover:text-white transition">Terms</a>
          </li>
          <li>|</li>
          <li>
            <a href="#" className="hover:text-white transition">Sitemap</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
