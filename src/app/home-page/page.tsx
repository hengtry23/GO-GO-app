import React from 'react'

export default function Home() {
  return (
    <main className="pt-20">
      {/* Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 flex justify-between items-center px-6 md:px-20 h-20 shadow-sm">
        <div className="flex items-center gap-12">
          <a className="text-2xl font-bold text-booking-blue" href="#">
            GOGO
          </a>

          <div className="hidden md:flex gap-8">
            <a className="text-primary border-b-2 border-primary pb-1" href="#">
              Destinations
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#">
              Itineraries
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#">
              Hotels
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#">
              Flights
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#">
              Cruises
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block px-4 py-2 text-primary">
            Sign In
          </button>
          <button className="bg-primary text-white px-6 py-2 rounded-lg">
            Book Now
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-[870px] flex items-center px-6 md:px-20 hero-gradient">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* LEFT */}
          <div>
            <span className="bg-secondary px-3 py-1 rounded-full text-sm">
              Explore the World
            </span>

            <h1 className="text-5xl font-bold mt-6">
              Discover Your Next <span className="text-primary">Adventure</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Experience travel like never before.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-primary text-white px-6 py-3 rounded-lg">
                Start Planning
              </button>
              <button className="border px-6 py-3 rounded-lg">
                View Itineraries
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRPTdQCkj5bx1qvYPapHsEnUadMyfKsX0ZDZJmvXleGrpGj40RV67CHUSzCH5DfgMe8SfvKvhqjNWdaAGbt0LB93VCjLxQR_Aml0RM00Ml2vrZklGbfvnWQEEISN2bxV0jiL_ezDfhPJGaVg1uIZD5I8tB8DtA2VhCpaz9CR0mK_vR6ALw9nl0DG84kfHQlaAmKVK5tbtZ1hX4_tWSQdOvwZ8R9EaiGjJZlzLvX8vNUwN8aUCbBb4Zgxd2qARRP2aFj9HishsMhIpu"
              alt="travel"
              className="rounded-3xl w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FOOTER (simple version) */}
      <footer className="py-20 px-6 md:px-20 border-t mt-20">
        <p className="text-center text-gray-500">
          © 2024 GOGO Travel
        </p>
      </footer>
    </main>
  );
}
