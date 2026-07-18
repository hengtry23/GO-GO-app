"use client";

import Link from "next/link";
import Image from "next/image";
import { destinations } from "../lib/destinations";

const trendingIds = [
  "wat-ek-phnom",
  "long-beach",
  "bokor-national-park",
  "kampot-river",
];

export default function TrendingPlaces() {
  const trending = destinations.filter((destination) =>
    trendingIds.includes(destination.id)
  );

  return (
    <section className="bg-emerald-50 dark:bg-zinc-900 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="mb-10 text-center text-4xl font-bold text-emerald-800 dark:text-emerald-400">
          Trending Places
        </h2>

        <div className="overflow-hidden">
          <div className="animate-scroll-left flex gap-6">
            {[...trending, ...trending].map((destination, index) => (
              <Link
                key={`${destination.id}-${index}`}
                href={`/destinations/${destination.id}`}
                className="group relative h-80 w-72 flex-shrink-0 overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl"
              >
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <h3 className="text-xl font-bold text-white">
                    {destination.title}
                  </h3>

                  <p className="mt-1 text-sm text-white/90">
                    {destination.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}