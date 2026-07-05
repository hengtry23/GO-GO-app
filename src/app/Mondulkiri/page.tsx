"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function MondulkiriPage() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".animate").forEach((el) => {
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
        <section className="relative h-[870px] w-full">
          <Image
            src=""
            alt="Mondulkiri"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />

          <div className="absolute bottom-20 left-10 max-w-2xl text-white animate">
            <span className="bg-green-700 px-4 py-1 text-xs rounded-full">
              Highland Escape
            </span>

            <h1 className="text-5xl font-bold mt-4">
              Mondulkiri: The Wild Heart
            </h1>

            <p className="mt-4 text-white/90 text-lg">
              Discover Cambodia’s emerald forests, waterfalls, cool mountains,
              and ethical elephant sanctuaries.
            </p>

            <div className="flex gap-4 mt-6">
              <button className="bg-green-700 px-6 py-3 rounded-xl">
                Book a Trek
              </button>
              <button className="bg-white/10 border border-white/30 px-6 py-3 rounded-xl">
                View Itinerary
              </button>
            </div>
          </div>
        </section>

        {/* BENTO GRID */}
        <section className="max-w-6xl mx-auto px-6 py-20 animate">
          <h2 className="text-3xl font-bold text-green-700 mb-8">
            Unforgettable Experiences
          </h2>

          <div className="grid grid-cols-12 grid-rows-2 gap-6 h-[650px]">

            {/* BIG */}
            <div className="col-span-8 row-span-1 rounded-3xl overflow-hidden relative">
              <img src="/Bousra.jpg"
                className="w-full h-full object-cover hover:scale-110 transition" />
              <div className="absolute bottom-0 p-6 text-white bg-gradient-to-t from-black/70 w-full">
                <h3 className="text-xl font-bold">Bou Sra Waterfall</h3>
                <p className="text-sm text-white/80">Iconic jungle waterfall</p>
              </div>
            </div>

            {/* ELEPHANT */}
            <div className="col-span-4 row-span-2 rounded-3xl overflow-hidden relative">
              <img src="elephant.jpg"
                className="w-full h-full object-cover hover:scale-110 transition" />
              <div className="absolute bottom-0 p-6 text-white bg-gradient-to-t from-black/70 w-full">
                <h3 className="text-xl font-bold">Elephant Sanctuary</h3>
                <p className="text-sm text-white/80">Ethical wildlife experience</p>
              </div>
            </div>

            {/* COFFEE */}
            <div className="col-span-4 row-span-1 rounded-3xl overflow-hidden relative">
              <img src="/coffee.jpg"
                className="w-full h-full object-cover hover:scale-110 transition" />
              <div className="absolute bottom-0 p-4 text-white bg-gradient-to-t from-black/70 w-full">
                <h3 className="font-bold">Highland Coffee</h3>
              </div>
            </div>

            {/* FOREST */}
            <div className="col-span-4 row-span-1 rounded-3xl overflow-hidden relative">
              <img src="forest.jpg"
                className="w-full h-full object-cover hover:scale-110 transition" />
              <div className="absolute bottom-0 p-4 text-white bg-gradient-to-t from-black/70 w-full">
                <h3 className="font-bold">Sea of Forest</h3>
              </div>
            </div>

          </div>
        </section>

        {/* INFO + BUDGET */}
        <section className="bg-[#f7f4e9] py-20 animate">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10">

            {/* LEFT */}
            <div>
              <h2 className="text-3xl font-bold text-green-700 mb-6">
                Expert Travel Tips
              </h2>

              <div className="space-y-4 text-gray-700">
                <p>🌡 Cooler climate (15°C - 20°C)</p>
                <p>🥾 Bring hiking boots</p>
                <p>🦟 Use insect repellent</p>
                <p>🌿 Support eco-tourism</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-green-700 mb-6">
                Estimated Costs
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span>Elephant Tour</span><span>$85 - $110</span>
                </div>
                <div className="flex justify-between">
                  <span>Jungle Trek</span><span>$140 - $180</span>
                </div>
                <div className="flex justify-between">
                  <span>Coffee Tour</span><span>$45 - $60</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-green-700 text-white py-3 rounded-xl">
                Customize Trip
              </button>
            </div>

          </div>
        </section>

        {/* MAP */}
        <section className="max-w-6xl mx-auto px-6 py-20 animate">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            Region Highlights
          </h2>

          <div className="h-[450px] rounded-3xl overflow-hidden relative">
            <img
              src=""
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 px-6 py-3 rounded-full">
                Exploring Mondulkiri Highlands
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FLOAT BUTTON */}
      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-green-700 text-white shadow-xl">
        💬
      </button>
    </div>
  );
}