import Link from "next/link";
import { destinations } from "../lib/destinations";

const trendingIds = [
  "wat-ek-phnom",
  "long-beach",
  "bokor-national-park",
  "kampot-river",
];

export default function TrendingPlaces() {
  const trending = trendingIds
    .map((id) => destinations.find((destination) => destination.id === id))
    .filter(Boolean);

  return (
    <section className="bg-emerald-50 dark:bg-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-emerald-800 dark:text-emerald-400 mb-10 text-center">
          Trending Places
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((destination) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.id}`}
              className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-400">
                {destination.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">{destination.location}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
