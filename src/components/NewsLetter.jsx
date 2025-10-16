import React from "react";
import { FiMail } from "react-icons/fi";

const Newsletter = () => {
  return (
    <section className="py-14 px-6 md:px-20 bg-gradient-to-r from-blue-50 to-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        Stay Updated with <span className="text-blue-600">CivicFix</span>
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mt-3">
        Subscribe to receive the latest updates, new features, and exclusive
        offers — straight to your inbox.
      </p>

      <form className="mt-8 flex w-full max-w-2xl mx-auto h-12 md:h-14 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <span className="flex items-center px-4 text-gray-400 border-r border-gray-200">
          <FiMail size={20} />
        </span>
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="flex-1 px-4 text-gray-700 outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 md:px-10 font-medium hover:bg-blue-700 active:scale-95 transition"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
