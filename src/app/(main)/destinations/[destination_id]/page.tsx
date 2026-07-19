import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarPlus, MapPin } from "lucide-react";
import { getDestinationById, destinations } from "../../../../lib/destinations";
import SaveTripButton from "../../../../components/SaveTripButton";
import AddToPlannerButton from "../../../../components/AddToPlannerButton";

export function generateStaticParams() {
  return destinations.map((destination) => ({
    destination_id: destination.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ destination_id: string }>;
}): Promise<Metadata> {
  const { destination_id } = await params;
  const destination = getDestinationById(destination_id);

  if (!destination) {
    return { title: "Destination Not Found" };
  }

  return {
    title: destination.title,
    description: destination.detail.tagline,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ destination_id: string }>;
}) {
  const { destination_id } = await params;
  const destination = getDestinationById(destination_id);

  if (!destination) {
    notFound();
  }

  const { detail } = destination;

  return (
    <div className="self-stretch pt-20 flex flex-col justify-start items-start">
      <div className="self-stretch h-125 md:h-162.5 xl:h-204.75 relative flex flex-col justify-center items-start overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.title}
          fill
          priority
          className="object-cover"
          unoptimized
        />
        <SaveTripButton
          destinationId={destination.id}
          destinationTitle={destination.title}
          className="size-10 right-6 top-6 xl:right-16 xl:top-6 absolute bg-white/30 rounded-full backdrop-blur-[6px] flex justify-center items-center hover:bg-white/50 transition-colors [&_svg]:size-5 [&_svg]:text-white"
        />
        <div className="absolute inset-0 px-6  pb-16 bg-linear-to-b from-black/0 to-black/60 flex flex-col justify-end items-start">
          <div className="w-full max-w-7xl mx-auto flex flex-col justify-start items-start gap-2">
            <div className="px-4 py-1 bg-orange-400 rounded-full inline-flex justify-start items-start">
              <div className="text-amber-900 text-base font-normal leading-6">
                {detail.heroTag}
              </div>
            </div>
            <h1 className="self-stretch pt-2 text-white text-4xl md:text-5xl font-bold leading-tight md:leading-14">
              {destination.title}
            </h1>
            <p className="max-w-2xl text-white/90 text-lg font-normal leading-7">
              {detail.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6  py-12 flex flex-col justify-start items-start lg:flex-row lg:gap-10">
        <div className="flex-1 flex flex-col justify-start items-start gap-16">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <h2 className="self-stretch text-emerald-900 dark:text-emerald-400 text-3xl font-semibold leading-10">
              About the Destination
            </h2>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              {detail.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="self-stretch text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <h2 className="self-stretch text-emerald-900 dark:text-emerald-400 text-2xl font-semibold leading-8">
              Destination Gallery
            </h2>
            <div className="self-stretch grid grid-cols-2 gap-3">
              {detail.gallery.map((image, index) => (
                <div
                  key={index}
                  className={`relative rounded-2xl overflow-hidden ${
                    index === 0 ? "col-span-2 h-72 md:h-100" : "h-40 md:h-56"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${destination.title} photo ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="self-stretch grid sm:grid-cols-2 gap-6">
            <div className="p-8 bg-orange-50 dark:bg-zinc-800 rounded-2xl flex flex-col justify-start items-start gap-4">
              <div className="flex justify-start items-center gap-3">
                <CalendarPlus className="size-5 text-emerald-900" />
                <h3 className="text-emerald-900 dark:text-emerald-400 text-2xl font-semibold leading-8">
                  Best Season
                </h3>
              </div>
              <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                {detail.bestSeason}
              </p>
            </div>
            <div className="p-8 bg-orange-50 dark:bg-zinc-800 rounded-2xl flex flex-col justify-start items-start gap-4">
              <div className="flex justify-start items-center gap-3">
                <MapPin className="size-5 text-emerald-900" />
                <h3 className="text-emerald-900 dark:text-emerald-400 text-2xl font-semibold leading-8">
                  Top Attractions
                </h3>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                {detail.topAttractions.map((attraction) => (
                  <div
                    key={attraction}
                    className="self-stretch flex justify-start items-center gap-2"
                  >
                    <div className="size-1.5 bg-amber-800 rounded-full shrink-0" />
                    <div className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                      {attraction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="sticky top-20 w-full lg:w-96 mt-16 lg:mt-0 flex flex-col justify-start items-start gap-6">
          <div className="self-stretch p-8 bg-white/70 dark:bg-zinc-900/70 rounded-4xl outline -outline-offset-1 outline-white/30 backdrop-blur-sm shadow-md flex flex-col justify-start items-start gap-6">
            <h3 className="self-stretch text-emerald-900 dark:text-emerald-400 text-2xl font-semibold leading-8">
              Estimated Budget
            </h3>
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex justify-between items-end">
                <div className="flex flex-col justify-start items-start gap-1">
                  <div className="text-neutral-500 dark:text-zinc-500 text-base font-normal uppercase leading-6 tracking-wide">
                    Per day / mid-range
                  </div>
                  <div className="text-amber-800 dark:text-amber-400 text-4xl font-bold leading-10">
                    ${detail.budgetPerDayUsd.toFixed(2)}
                  </div>
                </div>
                <div className="text-right text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                  {detail.budgetPerDayKhr}
                </div>
              </div>
              <div className="self-stretch pt-6 border-t border-stone-300 dark:border-zinc-700 flex flex-col justify-start items-start gap-3">
                {detail.budgetBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="self-stretch flex justify-between items-start"
                  >
                    <div className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                      {item.label}
                    </div>
                    <div className="text-stone-900 dark:text-zinc-100 text-base font-semibold leading-6">
                      {item.amount}
                    </div>
                  </div>
                ))}
              </div>
              <AddToPlannerButton
                destinationId={destination.id}
                className="self-stretch py-4 bg-emerald-900 rounded-2xl shadow-lg flex justify-center items-center gap-2 text-white text-base font-normal leading-6 hover:bg-emerald-800 transition-colors"
              />
            </div>
          </div>

          <div className="self-stretch rounded-4xl flex flex-col justify-start items-start overflow-hidden">
            <div className="self-stretch h-48 relative bg-stone-200 dark:bg-zinc-800 flex justify-center items-center">
              <MapPin className="size-7 text-neutral-500 dark:text-zinc-500" />
              <div className="absolute inset-0 bg-black/5" />
              <div className="w-[calc(100%-2rem)] p-4 left-4 bottom-4 absolute bg-white/90 rounded-xl backdrop-blur-xs flex justify-between items-center">
                <div className="flex flex-col justify-start items-start">
                  <div className="text-stone-900 dark:text-zinc-100 text-base font-bold leading-6">
                    
                    {destination.location.charAt(0) +
                      destination.location.slice(1).toLowerCase()}
                  </div>
                  <div className="text-neutral-500 dark:text-zinc-500 text-[10px] font-normal uppercase leading-4">
                    View on world map
                  </div>
                </div>
                <MapPin className="size-4 text-emerald-900" />
              </div>
              { destination.map && (
                <iframe
                  src={destination.map}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
