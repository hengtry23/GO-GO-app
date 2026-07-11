"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useProfileUser } from "../../../lib/profileContext";
import { getSavedTripIds } from "../../../lib/savedTrips";

export default function ProfilePageClient() {
  const user = useProfileUser();
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedCount(getSavedTripIds().length);
  }, []);

  return (
    <>
      <div className="self-stretch flex flex-col justify-start items-start gap-2">
        <h1 className="self-stretch text-emerald-900 dark:text-emerald-400 text-4xl md:text-5xl font-bold leading-tight md:leading-14">
          My Traveler Profile
        </h1>
        <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          Curate your Cambodian adventures and personalize your experience.
        </p>
      </div>

      <div className="self-stretch p-8 bg-white/70 dark:bg-zinc-900/70 rounded-4xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-300/20 dark:outline-zinc-800 backdrop-blur-[6px] flex flex-col sm:flex-row justify-start items-center sm:items-start gap-8">
        <div className="relative size-40 shrink-0 rounded-4xl shadow-md border-4 border-orange-50 bg-emerald-900 flex items-center justify-center">
          <span className="text-white text-5xl font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex-1 flex flex-col justify-start items-center sm:items-start gap-6">
          <div className="self-stretch flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
            <div className="flex flex-col justify-start items-center sm:items-start">
              <div className="text-stone-900 dark:text-zinc-100 text-3xl font-semibold leading-10 text-center sm:text-left">
                {user.name}
              </div>
              <div className="text-neutral-500 dark:text-zinc-500 text-sm font-normal leading-5">
                {user.email}
              </div>
            </div>
          </div>
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/profile/saved"
              className="p-4 bg-stone-200/40 dark:bg-zinc-800/40 rounded-2xl flex flex-col justify-start items-start gap-0.5 hover:bg-stone-200/70 transition-colors"
            >
              <div className="text-neutral-500 dark:text-zinc-500 text-xs font-semibold uppercase leading-4 tracking-wide">
                Saved Trips
              </div>
              <div className="text-emerald-900 dark:text-emerald-400 text-2xl font-semibold leading-8">
                {savedCount}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
