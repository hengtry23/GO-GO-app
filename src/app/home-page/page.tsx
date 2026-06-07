import React from 'react'
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import TrendingPlaces from "@/components/TrendingPlaces";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FeaturedDestinations />
        <TrendingPlaces />
      </main>

      <Footer />
    </>
  );
}