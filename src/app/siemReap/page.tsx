"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CalendarPlus, Map, Sun, Compass } from "lucide-react";

export default function SiemReapPage() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".animate-section").forEach((el) => {
      el.classList.add("opacity-0", "translate-y-10", "transition-all", "duration-700");
      observer.observe(el);
    });
  }, []);

  return (
    <div className="bg-[#fcf9ef] text-gray-900">

      {/* NAV */}
      <header className="fixed top-0 w-full bg-white/70 backdrop-blur z-50 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-bold text-xl text-green-700">GOGO</h1>

          <nav className="hidden md:flex gap-8 text-sm">
            <a className="text-green-700 border-b-2 border-green-700 pb-1" href="#">Destinations</a>
            <a className="hover:text-green-700" href="#">Planner</a>
            <a className="hover:text-green-700" href="#">Recommendations</a>
          </nav>

          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl hover:bg-gray-100">Sign In</button>
            <button className="px-5 py-2 bg-green-700 text-white rounded-full">
              Join GOGO
            </button>
          </div>
        </div>
      </header>

      <main className="pt-20">

        {/* HERO */}
        <section className="relative h-[900px] w-full">
          <Image
            src="/angkorwat.jpg"
            alt="Angkor Wat"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />

          <div className="absolute bottom-10 left-6 text-white max-w-2xl">
            <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
              UNESCO World Heritage
            </span>

            <h1 className="text-5xl font-bold mt-4">Siem Reap</h1>
            <p className="mt-3 text-white/90">
              The gateway to ancient temples and Cambodian culture.
            </p>
          </div>
        </section>

        {/* CONTENT */}
        <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-12 gap-10">

          {/* LEFT */}
          <div className="lg:col-span-8 space-y-16">

            {/* ABOUT */}
            <section className="animate-section">
              <h2 className="text-3xl font-bold text-green-700 mb-4">
                About Siem Reap
              </h2>

              <p className="text-gray-700 leading-relaxed">
                Siem Reap is the cultural heart of Cambodia, home to Angkor Wat
                and many ancient temples surrounded by jungle and history.
              </p>

              <p className="text-gray-700 mt-4">
                The city mixes ancient heritage with modern tourism, night markets,
                and vibrant street life.
              </p>
            </section>

            {/* GALLERY */}
            <section className="animate-section">
              <h3 className="text-2xl font-semibold mb-4 text-green-700">
                Visual Journey
              </h3>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                <Image className="rounded-xl" src="/bayon.jpg" alt="" width={400} height={300} />
                <Image className="rounded-xl" src="/tonle-sap.jpg" alt="" width={400} height={400} />
                <Image className="rounded-xl" src="/food.jpg" alt="" width={400} height={400} />
                <Image className="rounded-xl" src="/pub_street.jpg" alt="" width={400} height={400} />
                
              </div>
            </section>

            {/* INFO CARDS */}
            <section className="grid md:grid-cols-2 gap-6 animate-section">

              <div className="p-6 bg-white rounded-2xl shadow">
                <div className="flex items-center gap-2 text-green-700 mb-2">
                  <Sun />
                  <h4 className="font-bold">Best Season</h4>
                </div>
                <p className="text-gray-600 text-sm">
                  November to February is the best time for cool weather.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl shadow">
                <div className="flex items-center gap-2 text-green-700 mb-2">
                  <Compass />
                  <h4 className="font-bold">Top Attractions</h4>
                </div>

                <ul className="text-sm text-gray-600 list-disc ml-5">
                  <li>Angkor Wat</li>
                  <li>Bayon Temple</li>
                  <li>Ta Prohm</li>
                  <li>Floating Village</li>
                </ul>
              </div>

            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6">

            {/* BUDGET */}
            <div className="bg-white p-6 rounded-2xl shadow animate-section">
              <h3 className="font-bold text-lg text-green-700 mb-4">
                Estimated Budget
              </h3>

              <p className="text-3xl font-bold">$85/day</p>
              <p className="text-sm text-gray-500">Mid-range traveler</p>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Hotel</span><span>$45</span>
                </div>
                <div className="flex justify-between">
                  <span>Food</span><span>$20</span>
                </div>
                <div className="flex justify-between">
                  <span>Transport</span><span>$10</span>
                </div>
                <div className="flex justify-between">
                  <span>Activities</span><span>$10</span>
                </div>
              </div>

              <button className="mt-6 w-full flex items-center justify-center gap-2 bg-green-700 text-white py-3 rounded-xl">
                <CalendarPlus size={18} />
                Add To Planner
              </button>
            </div>

            {/* MAP */}
            <div className="bg-white rounded-2xl shadow overflow-hidden animate-section">
              <div className="h-40 flex items-center justify-center bg-gray-100">
                <Map className="text-gray-500" />
              </div>
              <div className="p-4">
                <p className="font-semibold">Siem Reap Province</p>
                <p className="text-xs text-gray-500">View on map</p>
              </div>
            </div>

          </aside>
        </div>
      </main>
    </div>
  );
}