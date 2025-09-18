import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative flex w-screen min-h-screen items-center justify-center text-center px-4
                 bg-fixed bg-center bg-cover"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/Images/hero-banner.jpg')`,
      }}
    >
      <div className="max-w-3xl mx-auto text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Discover the Latest in Tech Innovation
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Top-quality gadgets at prices you’ll love
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-700 text-white px-6 py-3 rounded-md font-semibold 
                     shadow-md transition transform hover:bg-blue-800 hover:-translate-y-1 hover:shadow-lg"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default Hero;
