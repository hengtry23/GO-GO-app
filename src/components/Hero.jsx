"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MapPin, Search as SearchIcon } from "lucide-react";
import { destinations } from "../lib/destinations";

const MAX_SUGGESTIONS = 6;

export default function Hero() {
  const router = useRouter();
  const listboxId = useId();
  const [destination, setDestination] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const suggestions = useMemo(() => {
    const query = destination.trim().toLowerCase();
    if (!query) return [];
    return destinations
      .filter(
        (place) =>
          place.title.toLowerCase().includes(query) ||
          place.location.toLowerCase().includes(query),
      )
      .slice(0, MAX_SUGGESTIONS);
  }, [destination]);

  const showSuggestions = isOpen && suggestions.length > 0;

  const goToSearch = (query) => {
    const params = new URLSearchParams();
    if (query) params.set("destination", query);
    router.push(`/search${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsOpen(false);
    goToSearch(destination);
  };

  const selectSuggestion = (place) => {
    setDestination(place.title);
    setIsOpen(false);
    setActiveIndex(-1);
    goToSearch(place.title);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1,
      );
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        selectSuggestion(suggestions[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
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
          className="relative flex w-full max-w-2xl flex-col items-stretch gap-2 rounded-3xl bg-orange-50/70 p-3 shadow-2xl outline -outline-offset-1 outline-white/20 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
        >
          <div className="flex flex-1 items-center gap-3 px-4 py-2">
            <MapPin className="h-5 w-5 shrink-0 text-emerald-900" />
            <input
              type="text"
              role="combobox"
              aria-expanded={showSuggestions}
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-activedescendant={
                activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
              }
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setIsOpen(true);
                setActiveIndex(-1);
              }}
              onFocus={() => setIsOpen(true)}
              onBlur={() => {
                // Delay so a click on a suggestion registers before the
                // listbox unmounts.
                setTimeout(() => setIsOpen(false), 150);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Where to go?"
              autoComplete="off"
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

          {showSuggestions && (
            <ul
              id={listboxId}
              role="listbox"
              aria-label="Destination suggestions"
              className="absolute left-0 right-0 top-full z-10 mt-2 overflow-hidden rounded-2xl bg-white shadow-xl outline -outline-offset-1 outline-black/5"
            >
              {suggestions.map((place, index) => (
                <li
                  key={place.id}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => selectSuggestion(place)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`flex w-full items-center gap-3 px-5 py-3 text-left transition-colors ${
                      index === activeIndex ? "bg-orange-50" : "bg-white"
                    }`}
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-emerald-900" />
                    <span className="flex flex-col">
                      <span className="text-sm font-medium text-neutral-800">
                        {place.title}
                      </span>
                      <span className="text-xs text-neutral-500">
                        {place.location}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
    </div>
  );
}
