"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { useProfileUser } from "../../../../lib/profileContext";
import { getSavedTripIds } from "../../../../lib/savedTrips";
import { getDestinationById } from "../../../../lib/destinations";

export default function TripsPageClient() {
  useProfileUser();
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedIds(getSavedTripIds());
  }, []);

  const savedDestinations = useMemo(
    () =>
      savedIds
        .map((id) => getDestinationById(id))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [savedIds],
  );

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-8">
      <div className="flex flex-col justify-start items-start gap-2">
        <h1 className="text-emerald-900 dark:text-emerald-400 text-4xl md:text-5xl font-bold leading-tight md:leading-14">
          My Trips
        </h1>
        <p className="text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          Your saved destinations, ready to build into an itinerary.
        </p>
      </div>

      {savedDestinations.length === 0 ? (
        <div className="self-stretch p-12 bg-orange-50 dark:bg-zinc-800 rounded-4xl flex flex-col justify-center items-center gap-3 text-center">
          <CalendarDays className="size-8 text-neutral-500 dark:text-zinc-500" />
          <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
            No saved trips yet. Save a destination to start planning your
            itinerary.
          </p>
          <Link
            href="/destinations"
            className="mt-2 px-6 py-2 bg-emerald-900 rounded-full text-white text-sm font-medium leading-5 tracking-tight hover:bg-emerald-800 transition-colors"
          >
            Browse Destinations
          </Link>
        </div>
      ) : (
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
          {savedDestinations.map((destination, index) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.id}`}
              className="group self-stretch flex items-stretch gap-4 p-4 bg-white dark:bg-zinc-900 rounded-3xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-200 dark:outline-zinc-800 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col justify-center items-center w-10 shrink-0">
                <span className="size-8 rounded-full bg-emerald-900 text-white text-sm font-semibold flex items-center justify-center">
                  {index + 1}
                </span>
              </div>
              <div className="relative w-28 h-28 shrink-0 rounded-2xl overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center items-start gap-1 min-w-0">
                <div className="text-stone-900 dark:text-zinc-100 text-xl font-semibold leading-7 truncate w-full">
                  {destination.title}
                </div>
                <div className="flex items-center gap-1.5 text-neutral-500 dark:text-zinc-500 text-sm font-normal">
                  <MapPin className="size-4 shrink-0" />
                  {destination.location}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
