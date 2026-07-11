"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MapPin, Calendar, Search as SearchIcon } from "lucide-react";

export default function Hero() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [when, setWhen] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (when) params.set("when", when);
    router.push(`/search${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/angkorwat.jpg"
          alt="Angkor Wat at sunrise, Cambodia"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/0" />
      </div>

      <div className="relative flex w-full max-w-4xl flex-col items-center gap-6 px-4">
        <h1 className="text-center text-4xl font-bold leading-tight text-white [text-shadow:0px_2px_4px_rgb(0_0_0/0.30)] sm:text-5xl sm:leading-14">
          Discover Cambodia Beautifully
        </h1>

        <p className="max-w-2xl text-center text-base font-normal leading-7 text-white/90 [text-shadow:0px_2px_4px_rgb(0_0_0/0.30)] sm:text-lg">
          Explore the hidden gems of the Kingdom of Wonder, from ancient
          heritage to pristine coastal retreats.
        </p>

        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-3xl flex-col items-stretch gap-2 rounded-3xl bg-orange-50/70 p-3 shadow-2xl outline -outline-offset-1 outline-white/20 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
        >
          <div className="flex flex-1 items-center gap-3 px-4 py-2">
            <MapPin className="h-5 w-5 shrink-0 text-emerald-900" />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where to go?"
              className="w-full bg-transparent text-base text-neutral-700 placeholder:text-neutral-700 focus:outline-none"
            />
          </div>

          <div className="hidden h-8 w-px bg-stone-300/30 sm:block" />

          <div className="flex flex-1 items-center gap-3 px-4 py-2">
            <Calendar className="h-5 w-5 shrink-0 text-emerald-900" />
            <input
              type="text"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              placeholder="When?"
              className="w-full bg-transparent text-base text-neutral-700 placeholder:text-neutral-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-amber-800 px-8 py-4 text-white transition-colors hover:bg-amber-900"
          >
            <SearchIcon className="h-4 w-4" />
            <span className="text-base leading-6">Search</span>
          </button>
        </form>
      </div>
    </div>
  );
}
