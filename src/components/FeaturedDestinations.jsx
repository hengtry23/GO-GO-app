import Image from "next/image";
import Link from "next/link";
import { destinations } from "../lib/destinations";

const featuredIds = ["angkor-wat", "bou-sra-waterfall", "royal-palace"];

export default function FeaturedDestinations() {
  const featured = featuredIds
    .map((id) => destinations.find((destination) => destination.id === id))
    .filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-emerald-800 dark:text-emerald-400 mb-10 text-center">
        Featured Destinations
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((destination) => (
          <Link
            key={destination.id}
            href={`/destinations/${destination.id}`}
            className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-white dark:bg-zinc-900"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={destination.image}
                alt={destination.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-emerald-800 dark:text-emerald-400 mb-2">
                {destination.title}
              </h3>
              <p className="text-gray-600 dark:text-zinc-400">{destination.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
