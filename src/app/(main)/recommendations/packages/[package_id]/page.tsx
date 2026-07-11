import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin } from "lucide-react";
import { getPackageById, packages } from "../../../../../lib/packages";
import AddToPlannerButton from "../../../../../components/AddToPlannerButton";

export function generateStaticParams() {
  return packages.map((pkg) => ({
    package_id: pkg.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ package_id: string }>;
}): Promise<Metadata> {
  const { package_id } = await params;
  const pkg = getPackageById(package_id);

  if (!pkg) {
    return { title: "Package Not Found" };
  }

  return {
    title: pkg.title,
    description: pkg.tagline,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ package_id: string }>;
}) {
  const { package_id } = await params;
  const pkg = getPackageById(package_id);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="self-stretch pt-20 flex flex-col justify-start items-start">
      <div className="self-stretch h-125 md:h-162.5 xl:h-175 relative flex flex-col justify-center items-start overflow-hidden">
        <Image
          src={pkg.coverImage}
          alt={pkg.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/0 to-black/60 px-6 md:px-10 xl:px-16 pb-16 flex flex-col justify-end items-start">
          <div className="w-full max-w-6xl mx-auto flex flex-col justify-start items-start gap-2">
            <div className="px-4 py-1 bg-orange-400 rounded-full">
              <div className="text-amber-900 text-base font-normal leading-6">
                {pkg.province} Package
              </div>
            </div>
            <h1 className="self-stretch pt-2 text-white text-4xl md:text-5xl font-bold leading-tight md:leading-14">
              {pkg.title}
            </h1>
            <p className="max-w-2xl text-white/90 text-lg font-normal leading-7">
              {pkg.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-white/90 text-sm font-medium">
              <span className="flex items-center gap-2">
                <CalendarDays className="size-4" />
                {pkg.durationDays} {pkg.durationDays === 1 ? "day" : "days"}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4" />
                {pkg.province}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 md:px-10 xl:px-16 py-12 flex flex-col justify-start items-start gap-16">
        <div className="self-stretch flex flex-col justify-start items-start gap-6">
          <h2 className="text-emerald-900 dark:text-emerald-400 text-3xl font-semibold leading-10">
            Trip Highlights
          </h2>
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pkg.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-center gap-2 p-4 bg-orange-50 dark:bg-zinc-800 rounded-xl"
              >
                <div className="size-1.5 bg-amber-800 rounded-full shrink-0" />
                <span className="text-neutral-700 dark:text-zinc-400 text-base font-normal">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="self-stretch flex flex-col justify-start items-start gap-6">
          <h2 className="text-emerald-900 dark:text-emerald-400 text-3xl font-semibold leading-10">
            Day-by-Day Itinerary
          </h2>
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            {pkg.itinerary.map((day) => (
              <div
                key={day.day}
                className="self-stretch flex flex-col md:flex-row items-stretch gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline -outline-offset-1 outline-stone-200"
              >
                <div className="relative w-full md:w-72 h-48 md:h-auto rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={day.image}
                    alt={day.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center items-start gap-2">
                  <div className="px-3 py-1 bg-emerald-900 rounded-full">
                    <span className="text-white text-xs font-bold uppercase tracking-wide">
                      Day {day.day}
                    </span>
                  </div>
                  <h3 className="text-stone-900 dark:text-zinc-100 text-2xl font-semibold leading-8">
                    {day.title}
                  </h3>
                  <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                    {day.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="self-stretch flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-8 bg-orange-50 dark:bg-zinc-800 rounded-3xl">
          <div className="flex flex-col justify-start items-start">
            <span className="text-neutral-500 dark:text-zinc-500 text-sm font-normal uppercase tracking-wide">
              Starting from
            </span>
            <span className="text-amber-800 dark:text-amber-400 text-4xl font-bold leading-10">
              ${pkg.priceFromUsd.toFixed(2)}
            </span>
            <span className="text-neutral-500 dark:text-zinc-500 text-sm font-normal">
              per person
            </span>
          </div>
          <AddToPlannerButton className="py-4 px-8 bg-emerald-900 rounded-2xl shadow-lg text-white text-base font-normal leading-6 hover:bg-emerald-800 transition-colors" />
        </div>

        <Link
          href="/recommendations"
          className="text-emerald-900 dark:text-emerald-400 text-sm font-medium leading-5 tracking-tight hover:underline"
        >
          ← Back to Recommendations
        </Link>
      </div>
    </div>
  );
}
