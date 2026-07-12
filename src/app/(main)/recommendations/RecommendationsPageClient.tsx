"use client";

import { useMemo, useState, type SubmitEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search as SearchIcon, ChevronRight, CalendarDays } from "lucide-react";
import {
  categories,
  destinations,
  type Category,
} from "../../../lib/destinations";
import { itineraries } from "../../../lib/itineraries";
import { packages } from "../../../lib/packages";

const featuredIds = [
  "bou-sra-waterfall",
  "kampot-river",
  "kep-beach",
  "bamboo-train",
];

export default function RecommendationsPageClient() {
  const [searchValue, setSearchValue] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | Category>("all");

  const featuredDestinations = useMemo(() => {
    const query = submittedQuery.trim().toLowerCase();
    const isFiltering = Boolean(query) || activeCategory !== "all";

    const source = isFiltering
      ? destinations
      : featuredIds
          .map((id) => destinations.find((d) => d.id === id))
          .filter((d): d is (typeof destinations)[number] => Boolean(d));

    return source
      .filter((d) => activeCategory === "all" || d.category === activeCategory)
      .filter((d) => (query ? d.title.toLowerCase().includes(query) : true));
  }, [activeCategory, submittedQuery]);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedQuery(searchValue);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6  pt-32 pb-20 flex flex-col justify-start items-start gap-16">
      <div className="self-stretch flex flex-col justify-start items-center gap-6">
        <h1 className="text-center text-stone-900 dark:text-zinc-100 text-5xl font-bold leading-14">
          Explore the Kingdom of Wonder
        </h1>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl p-2 bg-white/70 dark:bg-zinc-900/70 rounded-full outline -outline-offset-1 outline-white/30 backdrop-blur-[6px] shadow-xl flex justify-start items-center gap-2"
        >
          <div className="pl-6 flex justify-start items-center">
            <SearchIcon className="size-4 text-neutral-700 dark:text-zinc-400" />
          </div>
          <input
            type="text"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Where do you want to go?"
            aria-label="Where do you want to go?"
            className="flex-1 px-3 py-2.5 bg-transparent text-neutral-700 dark:text-zinc-400 placeholder:text-neutral-500 dark:placeholder:text-zinc-500 text-lg font-normal focus:outline-none"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-orange-400 rounded-full text-amber-900 text-sm font-medium leading-5 tracking-tight hover:bg-orange-500 transition-colors"
          >
            Search
          </button>
        </form>

        <div className="self-stretch pt-4 flex flex-wrap justify-center items-start gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium leading-5 tracking-tight transition-colors ${
                activeCategory === category.id
                  ? "bg-emerald-900 text-white shadow-md"
                  : "bg-stone-200 dark:bg-zinc-800 text-neutral-700 dark:text-zinc-400 hover:bg-stone-300"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {featuredDestinations.length === 0 &&
        (submittedQuery || activeCategory !== "all") && (
          <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal">
            {submittedQuery
              ? `No destinations match "${submittedQuery}".`
              : "No destinations match this category yet."}
          </p>
        )}
      {featuredDestinations.length > 0 && submittedQuery && (
        <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal">
          Showing results for &quot;{submittedQuery}&quot;
        </p>
      )}

      <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredDestinations.map((destination) => (
          <Link
            key={destination.id}
            href={`/destinations/${destination.id}`}
            className="group relative h-96 bg-white dark:bg-zinc-900 rounded-4xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <Image
              src={destination.image}
              alt={destination.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/0" />
            <div className="absolute left-0 bottom-0 p-8 flex flex-col justify-start items-start gap-2 max-w-md">
              <div className="px-3 py-1 bg-sky-800 rounded-full">
                <div className="text-sky-200 text-xs font-semibold leading-4 tracking-wide">
                  {destination.locationTag}
                </div>
              </div>
              <div className="pt-2 text-white text-3xl font-semibold leading-10">
                {destination.title}
              </div>
              <div className="text-stone-200 text-base font-normal leading-6">
                {destination.description}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="self-stretch pt-8 flex flex-col justify-start items-start gap-10">
        <div className="self-stretch flex justify-between items-end">
          <div className="flex flex-col justify-start items-start">
            <h2 className="text-stone-900 dark:text-zinc-100 text-3xl font-semibold leading-10">
              Travel Packages
            </h2>
            <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
              Pre-planned, day-by-day trips built around one province
            </p>
          </div>
        </div>
        <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <Link
              key={pkg.id}
              href={`/recommendations/packages/${pkg.id}`}
              className="group flex flex-col justify-start items-start bg-white dark:bg-zinc-900 rounded-3xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-200 overflow-hidden"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={pkg.coverImage}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 px-3 py-1 bg-white/90 rounded-full backdrop-blur-[6px]">
                  <span className="text-emerald-900 text-[10px] font-bold uppercase tracking-wide">
                    {pkg.province}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col justify-start items-start gap-2">
                <h3 className="text-stone-900 dark:text-zinc-100 text-xl font-semibold leading-7">
                  {pkg.title}
                </h3>
                <p className="text-neutral-700 dark:text-zinc-400 text-sm font-normal leading-6">
                  {pkg.tagline}
                </p>
                <div className="flex items-center justify-between self-stretch pt-2">
                  <span className="flex items-center gap-1.5 text-neutral-500 dark:text-zinc-500 text-sm font-medium">
                    <CalendarDays className="size-4" />
                    {pkg.durationDays} {pkg.durationDays === 1 ? "day" : "days"}
                  </span>
                  <span className="text-amber-800 dark:text-amber-400 text-sm font-semibold">
                    From ${pkg.priceFromUsd.toFixed(0)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="self-stretch flex flex-col justify-start items-start gap-10">
        <div className="self-stretch flex justify-between items-end">
          <div className="flex flex-col justify-start items-start">
            <h2 className="text-stone-900 dark:text-zinc-100 text-3xl font-semibold leading-10">
              Curated Itineraries
            </h2>
            <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
              Hand-picked experiences for every traveler
            </p>
          </div>
        </div>
        <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {itineraries.map((itinerary) => (
            <div
              key={itinerary.id}
              className="p-6 bg-white/70 dark:bg-zinc-900/70 rounded-3xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] backdrop-blur-[6px] flex flex-col justify-start items-start gap-2"
            >
              <div
                className={`size-12 rounded-2xl flex justify-center items-center ${itinerary.iconBgClassName}`}
              >
                {itinerary.icon}
              </div>
              <h3 className="self-stretch pt-4 text-stone-900 dark:text-zinc-100 text-2xl font-semibold leading-8">
                {itinerary.title}
              </h3>
              <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                {itinerary.description}
              </p>
              <Link
                href="/destinations"
                className="pt-4 flex justify-start items-center gap-2 text-emerald-900 dark:text-emerald-400 text-sm font-medium leading-5 tracking-tight hover:underline"
              >
                Explore
                <ChevronRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
