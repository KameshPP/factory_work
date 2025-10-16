import React from "react";
import { assets } from "../assets/assets";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const TestimonialCard = ({ testimonial, name, role, image, color }) => {
  return (
    <div className="bg-white/80 backdrop-blur rounded-lg shadow-md hover:shadow-lg transition flex flex-col">
      {/* Testimonial Text */}
      <div className="p-6 flex-1">
        <p className="text-gray-700 text-lg italic">"{testimonial}"</p>
      </div>

      {/* Bottom colored section */}
      <div
        className={`flex flex-col items-center justify-center py-4 rounded-b-lg ${color}`}
      >
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full border-2 border-white -mt-8 object-cover"
        />
        <p className="text-white font-bold mt-2">{name}</p>
        <p className="text-white/90 text-sm">{role}</p>
        <div className="flex gap-4 mt-2 text-white text-sm">
          <FaFacebookF />
          <FaTwitter />
          <FaLinkedinIn />
        </div>
      </div>
    </div>
  );
};

const Testimonial = () => {
  const testimonials = [
    {
      name: "Lance Jarvis",
      role: "Citizen",
      testimonial:
        "CivicFix helped me report neighborhood issues quickly and efficiently.",
      image: assets.testimonial_image_1,
      color: "bg-green-500",
    },
    {
      name: "Jane Doe",
      role: "Officer",
      testimonial:
        "Managing complaints through CivicFix is intuitive and saves a lot of time.",
      image: assets.testimonial_image_2,
      color: "bg-purple-500",
    },
    {
      name: "Neil Wilford",
      role: "Citizen",
      testimonial:
        "I appreciate the prompt updates and transparency in resolving civic issues.",
      image: assets.testimonial_image_1,
      color: "bg-blue-500",
    },
  ];

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-1">
        Customer Reviews
      </h2>
      <p className="text-gray-500 text-center mb-8">
        What our customers are saying…
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <TestimonialCard key={idx} {...t} />
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
