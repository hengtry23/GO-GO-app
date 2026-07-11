"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ChevronRight } from "lucide-react";
import { useProfileUser } from "../../../../lib/profileContext";
import { getSavedTripIds } from "../../../../lib/savedTrips";
import { getDestinationById } from "../../../../lib/destinations";

export default function SavedPlacesPageClient() {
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
      <div className="self-stretch flex justify-between items-end">
        <div className="flex flex-col justify-start items-start">
          <h1 className="text-stone-900 dark:text-zinc-100 text-3xl font-semibold leading-10">
            Saved Trips
          </h1>
          <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
            Places you&apos;ve bookmarked for your next adventure.
          </p>
        </div>
        {savedDestinations.length > 0 && (
          <Link
            href="/destinations"
            className="flex justify-start items-center gap-1 text-emerald-900 dark:text-emerald-400 text-base font-normal leading-6 hover:underline"
          >
            Browse more
            <ChevronRight className="size-4" />
          </Link>
        )}
      </div>

      {savedDestinations.length === 0 ? (
        <div className="self-stretch p-12 bg-orange-50 dark:bg-zinc-800 rounded-4xl flex flex-col justify-center items-center gap-3 text-center">
          <Bookmark className="size-8 text-neutral-500 dark:text-zinc-500" />
          <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
            No saved trips yet. Tap the bookmark icon on any destination to
            save it here.
          </p>
          <Link
            href="/destinations"
            className="mt-2 px-6 py-2 bg-emerald-900 rounded-full text-white text-sm font-medium leading-5 tracking-tight hover:bg-emerald-800 transition-colors"
          >
            Browse Destinations
          </Link>
        </div>
      ) : (
        <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedDestinations.map((destination) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.id}`}
              className="group bg-orange-50 dark:bg-zinc-800 rounded-4xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-300/20 dark:outline-zinc-800 flex flex-col justify-start items-start overflow-hidden"
            >
              <div className="self-stretch relative h-56 overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 px-4 py-1 bg-sky-100 rounded-full backdrop-blur-[6px]">
                  <span className="text-sky-800 text-xs font-semibold uppercase tracking-wide">
                    {destination.locationTag}
                  </span>
                </div>
              </div>
              <div className="self-stretch p-6 flex flex-col justify-start items-start gap-2">
                <div className="text-stone-900 dark:text-zinc-100 text-xl font-normal leading-8">
                  {destination.title}
                </div>
                <div className="text-neutral-700 dark:text-zinc-400 text-sm font-normal leading-6">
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
