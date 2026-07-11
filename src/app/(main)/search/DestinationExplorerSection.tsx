'use client';
import { Building2Icon, CastleIcon, ChevronRight, Parasol, Search, TreePine } from 'lucide-react';

import { SubmitEvent, useId, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { itineraries } from "../../../lib/itineraries";
import SaveTripButton from "../../../components/SaveTripButton";

const categoryChips = [
  { id: "all", label: "All Destinations", icon: null },
  { id: "beach", label: "Beach", icon: <Parasol className="text-gray-600 size-4" /> },
  { id: "culture", label: "Culture", icon: <CastleIcon className="text-gray-600 size-4" /> },
  { id: "nature", label: "Nature", icon: <TreePine className="text-gray-600 size-4" /> },
  { id: "city", label: "City", icon: <Building2Icon className="text-gray-600 size-4" /> },
];

const destinationCards = [
  {
    id: "mondulkiri",
    destinationId: "bou-sra-waterfall",
    category: "nature",
    className:
      "relative row-[1_/_2] col-[1_/_9] w-full h-[400px] bg-white rounded-4xl overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://www.phoadventure.com/uploads/0000/7/2025/09/18/mondulkiri-2.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-[#00658d]",
    badgeTextClassName: "text-[#c6e7ff]",
    badge: "Nature & Wildlife",
    title: "Mondulkiri",
    titleClassName:
      "flex items-center mt-[-1.00px] font-semibold text-white text-[32px] tracking-[0] leading-10 whitespace-nowrap relative w-fit",
    description: (
      <>
        Experience the misty highlands, majestic waterfalls, and
        <br />
        elephant sanctuaries in Cambodia&#39;s wild east.
      </>
    ),
    descriptionClassName:      
      "mt-[-1.00px] font-normal text-[#f1eee4] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: true,
  },
  {
    id: "kampot",
    destinationId: "kampot-river",
    category: "city",
    className:
      "relative row-[1_/_2] col-[9_/_13] w-full h-[400px] bg-white rounded-4xl overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://i.pinimg.com/736x/52/13/89/521389d9e6ed918029343584df51eed5.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-orange-400",
    badgeTextClassName: "text-amber-900",
    badge: "Riverside Bliss",
    title: "Kampot",
    titleClassName:
      "flex items-center mt-[-1.00px] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        Colonial charm meets salt fields and
        <br />
        pepper plantations.
      </>
    ),
    descriptionClassName:
      "mt-[-1.00px] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: false,
  },
  {
    id: "battambang",
    destinationId: "bamboo-train",
    category: "city",
    className:
      "relative row-[2_/_3] col-[1_/_5] w-full h-[350px] bg-white rounded-4xl overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://upload.wikimedia.org/wikipedia/commons/7/7d/Aerial_view_of_Battambang_city.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-emerald-900",
    badgeTextClassName: "text-[#94e8cb]",
    badge: "Heritage Rail",
    title: "Battambang",
    titleClassName:
      "flex items-center mt-[-1.00px] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        A unique bamboo train ride through the
        <br />
        countryside and colonial-era streets.
      </>
    ),
    descriptionClassName:
      "mt-[-1.00px] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: false,
  },
  {
    id: "Siem Reap",
    destinationId: "angkor-wat",
    category: "culture",
    className:
      "relative row-[2_/_3] col-[5_/_13] w-full h-[350px] bg-white rounded-4xl overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://i.pinimg.com/1200x/e4/ae/9b/e4ae9bcb87e038c32603584903e7672e.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-emerald-900",
    badgeTextClassName: "text-white",
    badge: "Culture & Art",
    title: "Siem Reap",
    titleClassName:
      "flex items-center mt-[-1.00px] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        Discover the bamboo train, ancient temples, and a thriving contemporary
        art scene.
      </>
    ),
    descriptionClassName:
      "flex items-center mt-[-1.00px] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 whitespace-nowrap relative w-fit",
    showHiddenAction: false,
  },
];


export const DestinationExplorerSection = () => {
  const searchInputId = useId();
  const router = useRouter();
  const searchParams = useSearchParams();
  const destinationQuery = searchParams.get("destination") ?? "";
  const whenQuery = searchParams.get("when") ?? "";

  const [searchValue, setSearchValue] = useState(destinationQuery);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDestinationCards = useMemo(() => {
    return destinationCards
      .filter((card) =>
        activeCategory === "all" ? true : card.category === activeCategory,
      )
      .filter((card) =>
        destinationQuery
          ? card.title.toLowerCase().includes(destinationQuery.toLowerCase())
          : true,
      );
  }, [destinationQuery, activeCategory]);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchValue) {
      params.set("destination", searchValue);
    } else {
      params.delete("destination");
    }
    router.replace(`/search${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  return (
    <section className="flex flex-col max-w-screen-xl items-start gap-16 pt-32 pb-20 px-6 md:px-10 xl:px-16 mx-auto relative w-full flex-[0_0_auto]">
      <div className="flex flex-col items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        <div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
          <h2 className="flex items-center justify-center mt-[-1.00px] font-bold text-[#1c1c16] dark:text-zinc-100 text-5xl text-center tracking-[-0.96px] leading-[56px] whitespace-nowrap relative w-fit">
            {destinationQuery
              ? `Results for "${destinationQuery}"`
              : "Explore the Kingdom of Wonder"}
          </h2>
          {whenQuery ? (
            <p className="mt-2 text-[#3e4944] dark:text-zinc-400 text-base">
              Travel dates: {whenQuery}
            </p>
          ) : null}
        </div>
        <form
          className="flex w-full max-w-2xl items-center gap-2 p-2 relative flex-[0_0_auto] bg-[#ffffffb2] dark:bg-zinc-900/70 rounded-full border border-solid border-[#ffffff4c] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]"
          onSubmit={handleSubmit}
          role="search" 

        >
          <div
            aria-hidden="true"
            className="absolute w-full h-full top-0 left-0 bg-[#ffffff01] rounded-full shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]"
          />
          <div className="inline-flex items-center pl-6 pr-0 py-0 relative flex-[0_0_auto]">
            <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
              <Search className='text-gray-600 size-4'/>
             
              {/* <img className="relative w-[18px] h-[18px]" alt="" src={icon} /> */}
            </div>
          </div>
          <div className="flex flex-col items-start pt-[11px] pb-3 px-3 relative flex-1 grow">
            <label className="sr-only" htmlFor={searchInputId}>
              Where do you want to go?
            </label>
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <input
                key={destinationQuery}
                id={searchInputId}
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Where do you want to go?"
                className="relative flex items-center self-stretch mt-[-1.00px] bg-transparent outline-none border-0 p-0 font-normal text-[#1c1c16] dark:text-zinc-100 placeholder:text-[#6f7a74] text-lg tracking-[0] leading-[normal]"
                aria-label="Search destinations"
              />
            </div>
          </div>
          <button
            type="submit"
            className="box-border flex-col justify-center px-8 py-3 bg-orange-400 rounded-full inline-flex items-center relative flex-[0_0_auto]"
          >
            <span className="flex items-center justify-center mt-[-1.00px] font-medium text-amber-900 text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
              Search
            </span>
          </button>
        </form>
        <div
          className="flex items-start justify-center gap-3 pt-4 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]"
          role="group"
          aria-label="Destination categories"
        >
          {categoryChips.map((chip) => {
            const isActive = activeCategory === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(chip.id)}
                className={`box-border inline-flex items-center gap-2 px-6 py-2 relative flex-[0_0_auto] rounded-full transition-colors ${
                  isActive
                    ? "bg-emerald-900 text-white"
                    : "bg-[#ebe8de] dark:bg-zinc-800 text-[#3e4944] dark:text-zinc-400 hover:bg-stone-300"
                }`}
              >
                {chip.icon && (
                  <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                    {chip.icon}
                  </div>
                )}
                <span
                  className={`relative flex items-center justify-center w-fit mt-[-1.00px] font-medium text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap ${
                    isActive ? "text-white" : "text-[#3e4944] dark:text-zinc-400"
                  }`}
                >
                  {chip.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {filteredDestinationCards.length === 0 ? (
        <p className="self-stretch text-[#3e4944] dark:text-zinc-400 text-base">
          {destinationQuery
            ? `No destinations match "${destinationQuery}".`
            : "No destinations match this category yet."}
        </p>
      ) : (
      <div className="grid grid-cols-12 grid-rows-[400px_350px] h-fit gap-6 self-stretch w-full">
        {filteredDestinationCards.map((card) => (
          <Link
            key={card.id}
            href={`/destinations/${card.destinationId}`}
            className={`group ${card.className}`}
          >
            <div
              className={`${card.imageClassName} transition-transform duration-300 group-hover:scale-105`}
            />
            <div className={card.overlayClassName} />
            <SaveTripButton
              destinationId={card.destinationId}
              destinationTitle={card.title}
              className="size-9 right-4 top-4 absolute bg-white/30 rounded-full backdrop-blur-[6px] flex justify-center items-center hover:bg-white/50 transition-colors [&_svg]:size-4 [&_svg]:text-white"
            />
            <div className="inline-flex flex-col items-start gap-2 p-8 absolute left-0 bottom-0">
              <div
                className={`inline-flex items-start px-3 py-1 relative flex-[0_0_auto] rounded-full ${card.badgeBgClassName}`}
              >
                <div
                  className={`flex items-center mt-[-1.00px] font-semibold text-xs tracking-[0.60px] leading-4 whitespace-nowrap relative w-fit ${card.badgeTextClassName}`}
                >
                  {card.badge}
                </div>
              </div>
              <div className="flex flex-col items-start pt-2 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
                <h3 className={card.titleClassName}>{card.title}</h3>
              </div>
              <div className="flex flex-col max-w-md items-start relative w-full flex-[0_0_auto] opacity-90">
                <p className={card.descriptionClassName}>{card.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      )}
      <div className="flex flex-col items-start gap-10 pt-8 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex items-end justify-between relative self-stretch w-full flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
              <h2 className="flex items-center mt-[-1.00px] font-semibold text-[#1c1c16] dark:text-zinc-100 text-[32px] tracking-[0] leading-10 whitespace-nowrap relative w-fit">
                Curated Itineraries
              </h2>
            </div>
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <p className="flex items-center mt-[-1.00px] font-normal text-[#3e4944] dark:text-zinc-400 text-base tracking-[0] leading-6 whitespace-nowrap relative w-fit">
                Hand-picked experiences for every traveler
              </p>
            </div>
          </div>
          <Link
            href="/recommendations"
            className="items-center gap-1 inline-flex relative flex-[0_0_auto] hover:underline"
          >
            <span className="flex items-center mt-[-1.00px] font-medium text-amber-800 dark:text-amber-400 text-sm tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
              View All Collections
            </span>
            <ChevronRight className="size-4 text-amber-800 dark:text-amber-400" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 self-stretch w-full">
          {itineraries.map((itinerary) => (
            <article
              key={itinerary.id}
              className="relative w-full h-fit flex flex-col items-start gap-2 p-6 bg-[#ffffffb2] dark:bg-zinc-900/70 rounded-3xl shadow-[0px_1px_2px_#0000000d] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]"
            >
              <div
                className={`flex w-12 h-12 items-center justify-center relative rounded-2xl ${itinerary.iconBgClassName}`}
              >
                {itinerary.icon}
              </div>
              <div className="items-start pt-4 pb-0 px-0 flex flex-col relative self-stretch w-full flex-[0_0_auto]">
                <h3 className="relative flex items-center self-stretch mt-[-1.00px] font-semibold text-[#1c1c16] dark:text-zinc-100 text-2xl tracking-[0] leading-8">
                  {itinerary.title}
                </h3>
              </div>
              <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <p className="relative self-stretch mt-[-1.00px] font-normal text-[#3e4944] dark:text-zinc-400 text-base tracking-[0] leading-6">
                  {itinerary.description}
                </p>
              </div>
              <Link
                href="/recommendations"
                className="box-border gap-2 pt-4 pb-0 px-0 inline-flex items-center relative flex-[0_0_auto] hover:underline"
                aria-label={`Explore ${itinerary.title}`}
              >
                <span className="flex items-center justify-center mt-[-1.00px] font-medium text-emerald-900 dark:text-emerald-400 text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
                  Explore
                </span>
                <ChevronRight className="size-4 text-emerald-900 dark:text-emerald-400" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
