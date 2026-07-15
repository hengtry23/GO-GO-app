"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, Search as SearchIcon } from "lucide-react";
import {
  categories,
  categoryLabels,
  destinations,
  type Category,
  type Destination,
} from "../../../lib/destinations";
import SaveTripButton from "../../../components/SaveTripButton";

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <div className="group self-stretch bg-white dark:bg-zinc-900 rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-300 dark:outline-zinc-700 flex flex-col justify-start items-start overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-emerald-900/20">
      <div className="self-stretch relative flex flex-col justify-center items-start overflow-hidden h-52">
        <Image
  src={destination.image}
  alt={destination.title}
  fill
  className="object-cover transition-transform duration-700 group-hover:scale-110"
/>
        {destination.badge && (
          <div
            className={`px-3 py-1 left-3 top-3 absolute rounded-full flex flex-col justify-start items-start ${
              destination.badgeStyle === "emerald"
                ? "bg-emerald-900"
                : destination.badgeStyle === "amber"
                  ? "bg-amber-800"
                  : "bg-white/90 backdrop-blur-[6px]"
            }`}
          >
            <div
              className={`text-[10px] font-bold uppercase leading-4 tracking-wide ${
                destination.badgeStyle === "light"
                  ? "text-emerald-900"
                  : "text-white"
              }`}
            >
              {destination.badge}
            </div>
          </div>
        )}
        <SaveTripButton
          destinationId={destination.id}
          destinationTitle={destination.title}
          className="size-8 right-3 top-3 absolute bg-white/30 rounded-full backdrop-blur-[6px] flex justify-center items-center hover:bg-white/50 transition-colors [&_svg]:size-4 [&_svg]:text-white"
        />
      </div>
      <div className="self-stretch p-5 flex flex-col justify-start items-start gap-3 transition-all duration-500 group-hover:-translate-y-2">
        <div className="self-stretch flex justify-between items-center">
          <div className="text-amber-800 dark:text-amber-400 text-xs font-semibold uppercase leading-4 tracking-wide">
            {destination.location}
          </div>
          <div className="text-neutral-700 dark:text-zinc-400 text-xs font-semibold leading-4 tracking-wide">
            {destination.locationTag}
          </div>
        </div>
        <div className="self-stretch text-stone-900 dark:text-zinc-100 text-2xl font-semibold leading-8">
          {destination.title}
        </div>
        <div className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
          {destination.description}
        </div>
        <div className="self-stretch pt-2 flex justify-start items-start gap-2">
          <Link
            href={`/destinations/${destination.id}`}
            className="flex-1 pt-2 pb-2.5 rounded-lg outline -outline-offset-1 outline-amber-800 dark:outline-amber-400 flex flex-col justify-center items-center text-amber-800 dark:text-amber-400 text-sm font-medium leading-5 tracking-tight hover:bg-amber-50 dark:hover:bg-zinc-800 transition-colors"
          >
            View Details
          </Link>
          <Link
            href={`/destinations/${destination.id}`}
            aria-label={`Go to ${destination.title}`}
            className="size-10 bg-orange-50 dark:bg-zinc-800 rounded-lg flex justify-center items-center hover:bg-orange-100 dark:hover:bg-zinc-700 transition-colors"
          >
            <ArrowRight className="size-4 text-neutral-700 dark:text-zinc-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CategorySection({
  category,
  items,
  onViewAll,
}: {
  category: Category;
  items: Destination[];
  onViewAll: (category: Category) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-8">
      <div className="self-stretch flex justify-between items-center">
        <div className="text-stone-900 dark:text-zinc-100 text-3xl font-semibold leading-10">
          {categoryLabels[category]}
        </div>
        <button
          type="button"
          onClick={() => onViewAll(category)}
          className="flex justify-start items-center gap-1 text-emerald-900 dark:text-emerald-400 text-sm font-medium leading-5 tracking-tight hover:underline"
        >
          View All
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}

export default function DestinationsPageClient() {
  const [activeCategory, setActiveCategory] = useState<"all" | Category>("all");
  const [searchValue, setSearchValue] = useState("");

  const visibleCategories: Category[] =
    activeCategory === "all"
      ? ["city", "beach", "nature", "culture"]
      : [activeCategory];

  const query = searchValue.trim().toLowerCase();
  const filteredDestinations = query
    ? destinations.filter((d) => d.title.toLowerCase().includes(query))
    : destinations;

  const hasResults = visibleCategories.some((category) =>
    filteredDestinations.some((d) => d.category === category),
  );

  return (
    <>
      <div className="w-full max-w-7xl mx-auto px-6  pt-32 pb-12 flex flex-col justify-start items-start gap-2">
        <h1 className="self-stretch text-stone-900 dark:text-zinc-100 text-5xl font-bold leading-14">
          Destinations
        </h1>
        <p className="max-w-2xl text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          Discover Cambodia&apos;s most popular destinations based on your
          travel style.
        </p>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 ">
        <div className="relative w-full max-w-md">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-neutral-500 dark:text-zinc-500" />
          <input
            type="text"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search destinations..."
            aria-label="Search destinations"
            className="w-full pl-11 pr-4 py-2.5 rounded-full border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-neutral-700 dark:text-zinc-300 placeholder:text-neutral-500 dark:placeholder:text-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-900/20 dark:focus:ring-emerald-400/20"
          />
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6  pt-6">
        <div className="self-stretch border-b border-stone-300 dark:border-zinc-800 flex flex-wrap justify-start items-start gap-6 md:gap-10 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`pb-4 flex flex-col justify-center items-center whitespace-nowrap text-sm font-medium leading-5 tracking-tight border-b-2 transition-colors ${
                activeCategory === category.id
                  ? "border-emerald-900 dark:border-emerald-400 text-emerald-900 dark:text-emerald-400"
                  : "border-transparent text-neutral-700 dark:text-zinc-400 hover:text-emerald-900 dark:hover:text-emerald-400"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6  pt-12 pb-24 flex flex-col justify-start items-start gap-24">
        {hasResults ? (
          visibleCategories.map((category) => (
            <CategorySection
              key={category}
              category={category}
              items={filteredDestinations.filter(
                (d) => d.category === category,
              )}
              onViewAll={setActiveCategory}
            />
          ))
        ) : (
          <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal">
            No destinations match &quot;{searchValue}&quot;.
          </p>
        )}
      </div>
    </>
  );
}
