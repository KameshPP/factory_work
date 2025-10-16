import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Banner from "../components/Banner";
import Title from "../components/Title";
// import FeaturedSection from "../components/FeaturedWork";
import Testimonial from "../components/Testimonial";
import NewsLetter from "../components/NewsLetter";
// import Footer from "../components/Footer";

const Home = () => {
  const location = useLocation();

  // Handle scroll to section when navigating from navbar
  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.querySelector(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location.state]);

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
      {/* Hero Banner */}
      <div className="relative w-full">
        <Banner />
        {/* Overlay CTA */}
        <div className="absolute inset-0 flex flex-col justify-end items-start p-6 md:p-16">
          <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
            Manage Factory Tasks Efficiently
          </h1>
          <p className="mt-4 text-white text-lg md:text-xl drop-shadow-md max-w-xl">
            FactoryFix helps workers, supervisors, and managers coordinate tasks, track progress, and optimize workflow in your factory or workshop.
          </p>
          <button className="mt-6 px-6 py-3 rounded-2xl bg-primary text-white hover:bg-primary-hover transition duration-300">
            Get Started
          </button>
        </div>
      </div>

      {/* About / Features */}
      <section id="about" className="py-16 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            About <span className="text-primary">FactoryFix</span>
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            FactoryFix is a platform that streamlines task assignment, progress tracking, and supervisor coordination. Workers get tasks, update their status, and management ensures smooth operations.
          </p>

          {/* Feature Cards */}
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-bg-card rounded-2xl shadow hover:shadow-lg hover:scale-105 transition transform duration-300">
              <h3 className="text-xl font-semibold text-primary">Task Assignment</h3>
              <p className="mt-2 text-muted">
                Workers receive tasks automatically based on location, skill, or department.
              </p>
            </div>
            <div className="p-6 bg-bg-card rounded-2xl shadow hover:shadow-lg hover:scale-105 transition transform duration-300">
              <h3 className="text-xl font-semibold text-primary">Real-time Tracking</h3>
              <p className="mt-2 text-muted">
                Supervisors and managers monitor work progress and status updates instantly.
              </p>
            </div>
            <div className="p-6 bg-bg-card rounded-2xl shadow hover:shadow-lg hover:scale-105 transition transform duration-300">
              <h3 className="text-xl font-semibold text-primary">Efficient Coordination</h3>
              <p className="mt-2 text-muted">
                Workers, supervisors, and managers collaborate seamlessly for faster completion of tasks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section removed */}

      {/* Testimonials */}
      <section id="services" className="py-16 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto bg-bg-card rounded-2xl shadow-sm p-8">
          <Title text="What Our Workers Are Saying" />
          <Testimonial />
        </div>
      </section>

      {/* Newsletter */}
      <section id="contact" className="py-16 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto bg-bg-card rounded-2xl shadow-sm p-8">
          <Title text="Stay Updated on Factory Tasks" />
          <NewsLetter />
        </div>
      </section>

      {/* Footer removed - handled by App.jsx */}
    </div>
  );
};

export default Home;
