"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-lg transition-all ${
        scrolled
          ? "bg-white/95 shadow-md"
          : "bg-white/80"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-3xl font-bold text-green-800">
          GOGO
        </h1>

        <div className="hidden md:flex gap-8">
          <a href="#">Destinations</a>
          <a href="#">Planner</a>
          <a href="#">Recommendations</a>
        </div>

        <button className="bg-green-800 text-white px-5 py-2 rounded-full">
          Join GOGO
        </button>
      </div>
    </nav>
  );
}