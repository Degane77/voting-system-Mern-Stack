import React from "react";

const Hero = () => (
  <div className="bg-red-900 text-white py-16 text-center">
    <h1 className="text-4xl font-bold mb-4">
      Welcome to the Digital Voting Platform
    </h1>
    <p className="text-lg mb-6">
      Vote securely. Vote quickly. Your voice matters.
    </p>
    <a
      href="/"
      className="bg-yellow-400 text-red-900 font-semibold py-2 px-6 rounded-lg hover:bg-white hover:text-red-900 transition"
    >
      Get Started
    </a>
  </div>
);

export default Hero;
