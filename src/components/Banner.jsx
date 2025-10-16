import React, { useState, useEffect, useRef } from "react";

// Import images
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import banner4 from "../assets/banner4.png";

const images = [banner1, banner2, banner3, banner4];

const Banner = () => {
  const [index, setIndex] = useState(0);
  const slideRef = useRef();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000); // change every 3 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // When we reach the duplicate slide, reset index without animation
    if (index === images.length) {
      const timeout = setTimeout(() => {
        slideRef.current.style.transition = "none";
        setIndex(0);
        slideRef.current.style.transform = `translateX(0%)`;
      }, 700); // match the duration of transition
      return () => clearTimeout(timeout);
    } else {
      slideRef.current.style.transition = "transform 0.7s ease-in-out";
      slideRef.current.style.transform = `translateX(-${index * 100}%)`;
    }
  }, [index]);

  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      <div
        ref={slideRef}
        className="flex"
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`banner-${i}`}
            className="w-full h-[400px] object-cover flex-shrink-0"
          />
        ))}
        {/* Duplicate first image for smooth looping */}
        <img
          src={images[0]}
          alt="banner-duplicate"
          className="w-full h-[400px] object-cover flex-shrink-0"
        />
      </div>
    </div>
  );
};

export default Banner;
