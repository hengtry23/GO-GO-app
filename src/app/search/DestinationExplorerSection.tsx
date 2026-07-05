'use client';
import { Building, Building2Icon, CastleIcon, Leaf, Menu, MountainSnow, Parasol, TreePine, Utensils } from 'lucide-react';
import { Search } from 'lucide-react';
import { Building2 } from 'lucide-react';

import { FormEvent, useId, useState } from "react";
// import icon from "./icon.svg";
// import icon2 from "./icon-2.svg";
// import icon3 from "./icon-3.svg";
// import icon4 from "./icon-4.svg";
// import icon5 from "./icon-5.svg";
// import icon6 from "./icon-6.svg";
// import icon7 from "./icon-7.svg";
// import icon8 from "./icon-8.svg";
// import icon9 from "./icon-9.svg";
// import icon10 from "./icon-10.svg";
// import icon11 from "./icon-11.svg";
// import icon12 from "./icon-12.svg";
// import image from "./image.svg";

const categoryChips = [
  {
    id: "all",
    label: "All Destiantions",
    iconSrc: null,
    iconClassName: "",
    active: true,
  },
  {
    id: "beach",
    label: "Beach",
    iconSrc: <Parasol className='text-gray-600 size-4'/>,
    iconClassName: "relative w-[13.5px] h-[13.52px]",
    active: false,
  },
  {
    id: "culture",
    label: "Culture",
    iconSrc: <CastleIcon className='text-gray-600 size-4'/>,
    iconClassName: "relative w-[15px] h-[15.75px]",
    active: false, 
  },
  {
    id: "nature",
    label: "Nature",
    iconSrc: <TreePine className='text-gray-600 size-4'/>,
    iconClassName: "relative w-[18px] h-[15px]",
    active: false,
  },
  {
    id: "city",
    label: "City",
    iconSrc:<Building2Icon className='text-gray-600 size-4'/>,         
    iconClassName: "relative w-[13.5px] h-[14.25px]",
    active: false,
  },
];

const destinationCards = [
  {             
    id: "mondulkiri",
    className:
      "relative row-[1_/_2] col-[1_/_9] w-full h-[400px] bg-white rounded-[32px] overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://www.phoadventure.com/uploads/0000/7/2025/09/18/mondulkiri-2.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-[#00658d]",
    badgeTextClassName: "text-[#c6e7ff]",
    badge: "Nature & Wildlife",
    title: "Mondulkiri",
    titleClassName:
      "flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-white text-[32px] tracking-[0] leading-10 whitespace-nowrap relative w-fit",
    description: (
      <>
        Experience the misty highlands, majestic waterfalls, and
        <br />
        elephant sanctuaries in Cambodia&#39;s wild east.
      </>
    ),
    descriptionClassName:      
      "mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#f1eee4] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: true,
  },
  {
    id: "kampot",
    className:
      "relative row-[1_/_2] col-[9_/_13] w-full h-[400px] bg-white rounded-[32px] overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://i.pinimg.com/736x/52/13/89/521389d9e6ed918029343584df51eed5.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-[#fc8a40]",
    badgeTextClassName: "text-[#672c00]",
    badge: "Riverside Bliss",
    title: "Kampot",
    titleClassName:
      "flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        Colonial charm meets salt fields and
        <br />
        pepper plantations.
      </>
    ),
    descriptionClassName:
      "mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: false,
  },
  {
    id: "battambang",
    className:
      "relative row-[2_/_3] col-[1_/_5] w-full h-[350px] bg-white rounded-[32px] overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://upload.wikimedia.org/wikipedia/commons/7/7d/Aerial_view_of_Battambang_city.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-[#006b54]",
    badgeTextClassName: "text-[#94e8cb]",
    badge: "Coastal Retreat",
    title: "battambang",
    titleClassName:
      "flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        The historic seaside town famous for its
        <br />
        blue crabs.
      </>
    ),
    descriptionClassName:
      "mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 relative w-fit",
    showHiddenAction: false,
  },
  {
    id: "Siem Reap",
    className:
      "relative row-[2_/_3] col-[5_/_13] w-full h-[350px] bg-white rounded-[32px] overflow-hidden shadow-[0px_1px_2px_#0000000d]",
    imageClassName:
      "absolute w-full h-full top-0 left-0 bg-[url(https://i.pinimg.com/1200x/e4/ae/9b/e4ae9bcb87e038c32603584903e7672e.jpg)] bg-cover bg-[50%_50%]",
    overlayClassName:
      "absolute w-full h-full top-0 left-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_50%,rgba(0,0,0,0)_100%)]",
    badgeBgClassName: "bg-[#016b54]",
    badgeTextClassName: "text-white",
    badge: "Culture & Art",
    title: "Siem Reap",
    titleClassName:
      "flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-8 whitespace-nowrap relative w-fit",
    description: (
      <>
        Discover the bamboo train, ancient temples, and a thriving contemporary
        art scene.
      </>
    ),
    descriptionClassName:
      "flex items-center mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#ebe8de] text-base tracking-[0] leading-6 whitespace-nowrap relative w-fit",
    showHiddenAction: false,
  },
];

const itineraryCards = [
  {
    id: "wellness",
    iconBgClassName: "bg-[#82d7ba]",
    iconSrc: <Leaf className='text-green-700 size-4'/>,
    iconClassName: "relative w-[19.95px] h-5",
    title: "Wellness & Zen",
    description: (
      <>
        Yoga retreats in Koh Rong and spiritual
        <br />
        journeys through Angkor.
      </>
    ),
    actionIcon: <Parasol/>,
  },
  {
    id: "culinary",
    iconBgClassName: "bg-[#ffb68d]",
    iconSrc: <Utensils className='text-orange-400 size-4' />,
    iconClassName: "relative w-[15px] h-5",
    title: "Culinary Heritage",
    description: (
      <>
        From street food markets to fine-dining
        <br />
        Khmer cuisine.
      </>
    ),
    actionIcon: <Parasol/>,
  },
  {
    id: "hidden-trails",
    iconBgClassName: "bg-[#82cfff]",
    iconSrc: <MountainSnow/>,
    iconClassName: "relative w-[14.49px] h-[21.5px] text-gray-600 size-4",
    title: "Hidden Trails",
    description: (
      <>
        Off-the-beaten-path treks in the
        <br />
        Cardamom Mountains.
      </>
    ),
    actionIcon: <Parasol/>,
  },
];

export const DestinationExplorerSection = () => {
  const searchInputId = useId();
  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="flex flex-col max-w-screen-xl items-start gap-16 pt-32 pb-20 px-16 relative w-full flex-[0_0_auto]">
      <div className="flex flex-col items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        <div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
          <h2 className="flex items-center justify-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-[#1c1c16] text-5xl text-center tracking-[-0.96px] leading-[56px] whitespace-nowrap relative w-fit">
            Explore the Kingdom of Wonder
          </h2>
        </div>
        <form
          className="flex max-w-2xl w-[672px] items-center gap-2 p-2 relative flex-[0_0_auto] bg-[#ffffffb2] rounded-full border border-solid border-[#ffffff4c] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]"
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
                id={searchInputId}
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Where do you want to go?"
                className="relative flex items-center self-stretch mt-[-1.00px] bg-transparent outline-none border-0 p-0 [font-family:'Inter-Regular',Helvetica] font-normal text-[#1c1c16] placeholder:text-[#6f7a74] text-lg tracking-[0] leading-[normal]"
                aria-label="Search destinations"
              />
            </div>
          </div>
          <button
            type="submit"
            className="box-border flex-col justify-center px-8 py-3 bg-[#fc8a40] rounded-full inline-flex items-center relative flex-[0_0_auto]"
          >
            <span className="flex items-center justify-center mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-[#672c00] text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
              Search
            </span>
          </button>
        </form>
        <div
          className="flex items-start justify-center gap-3 pt-4 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]"
          role="group"
          aria-label="Destination categories"
        >
          {categoryChips.map((chip) =>
            chip.active ? (
              <button
                key={chip.id}
                
                type="button"
                aria-pressed="true"
                className="box-border flex-col justify-center px-6 py-2 bg-[#00513f] rounded-full inline-flex items-center relative flex-[0_0_auto]"
              >
                <div className="absolute w-full h-full top-0 left-0 bg-[#ffffff01] rounded-full shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]" />
                <span className="flex items-center justify-center mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-white text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
                  {chip.label}
                </span>
              </button>
            ) : (
              <button
                key={chip.id}
                type="button"
                aria-pressed="false"
                className="box-border inline-flex items-center gap-2 px-6 py-2 relative flex-[0_0_auto] bg-[#ebe8de] rounded-full"
              >
                <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                  {/* <img
                    className={chip.iconClassName}
                    alt=""
                    src={chip.iconSrc as string}
                  /> */}
                  <div>
                    {chip.iconSrc}
                  </div>
                </div>
                <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-[#3e4944] text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap">
                  {chip.label}
                </span>
              </button>
            ),
          )}
        </div>
      </div>
      <div className="grid grid-cols-12 grid-rows-[400px_350px] h-fit gap-6 self-stretch w-full">
        {destinationCards.map((card) => (
          <article key={card.id} className={card.className}>
            <div className={card.imageClassName} />
            <div className={card.overlayClassName} />
            <div className="inline-flex flex-col items-start gap-2 p-8 absolute left-0 bottom-0">
              <div
                className={`inline-flex items-start px-3 py-1 relative flex-[0_0_auto] rounded-full ${card.badgeBgClassName}`}
              >
                <div
                  className={`flex items-center mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-xs tracking-[0.60px] leading-4 whitespace-nowrap relative w-fit ${card.badgeTextClassName}`}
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
            {/* {card.showHiddenAction ? (
              <button
                type="button"
                aria-label={`Save ${card.title}`}
                className="inline-flex flex-col items-start p-3 absolute top-6 right-6 bg-[#ffffffb2] rounded-full border border-solid border-[#ffffff4c] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] opacity-0"
              >
                <img
                  className="relative w-[13px] h-[13px]"
                  alt=""
                  src={icon5}
                />
              </button>
            ) : null} */}
          </article>
        ))}
      </div>
      <div className="flex flex-col items-start gap-10 pt-8 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex items-end justify-between relative self-stretch w-full flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
              <h2 className="flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-[#1c1c16] text-[32px] tracking-[0] leading-10 whitespace-nowrap relative w-fit">
                Curated Itineraries
              </h2>
            </div>
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <p className="flex items-center mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6 whitespace-nowrap relative w-fit">
                Hand-picked experiences for every traveler
              </p>
            </div>
          </div>
          <button
            type="button"
            className="items-center gap-1 inline-flex relative flex-[0_0_auto]"
            aria-label="View all collections"
          >
            <span className="flex items-center mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-[#9b4500] text-sm tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
              View All Collections
            </span>
            <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
              
              {/* <img className="relative w-[4.32px] h-[7px]" alt="" src={icon6} /> */}
            </div>
          </button>
        </div>
        <div className="grid grid-cols-3 grid-rows-[256px] h-fit gap-6 self-stretch w-full">
          {itineraryCards.map((card) => (
            <article
              key={card.id}
              className="relative row-[1_/_2] w-full h-fit flex flex-col items-start gap-2 p-6 bg-[#ffffffb2] rounded-3xl shadow-[0px_1px_2px_#0000000d] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]"
            >
              <div
                className={`flex w-12 h-12 items-center justify-center relative rounded-2xl ${card.iconBgClassName}`}
              >
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  {card.iconSrc}
                  
                  {/* <img
                    className={card.iconClassName}
                    alt=""
                    src={card.iconSrc}
                  /> */}
                </div>
              </div>
              <div className="items-start pt-4 pb-0 px-0 flex flex-col relative self-stretch w-full flex-[0_0_auto]">
                <h3 className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-[#1c1c16] text-2xl tracking-[0] leading-8">
                  {card.title}
                </h3>
              </div>
              <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <p className="relative self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6">
                  {card.description}
                </p>
              </div>
              <button
                type="button"
                className="box-border gap-2 pt-4 pb-0 px-0 inline-flex items-center relative flex-[0_0_auto]"
                aria-label={`Explore ${card.title}`}
              >
                <span className="flex items-center justify-center mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-[#00513f] text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit">
                  Explore
                </span>
                <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                  {/* <img
                    className="relative w-4 h-4"
                    alt=""
                    src={card.actionIcon}
                  /> */}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
