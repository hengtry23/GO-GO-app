import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Compass, Heart, Leaf, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about GOGO's mission to help travelers discover Cambodia beautifully.",
};

const values = [
  {
    icon: Compass,
    title: "Curated, Not Crowded",
    description:
      "We hand-pick destinations, itineraries, and travel packages so you spend less time planning and more time exploring.",
  },
  {
    icon: Leaf,
    title: "Sustainable Travel",
    description:
      "We highlight community-based tourism and ethical experiences, like elephant sanctuaries that never allow riding.",
  },
  {
    icon: Heart,
    title: "Made With Local Insight",
    description:
      "Every recommendation is rooted in real knowledge of Cambodia's provinces, seasons, and hidden gems.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-10 xl:px-16 pt-32 pb-24 flex flex-col justify-start items-start gap-16">
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <h1 className="self-stretch text-stone-900 dark:text-zinc-100 text-5xl font-bold leading-14">
          About GOGO
        </h1>
        <p className="max-w-2xl text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          GOGO helps travelers discover the Kingdom of Wonder beautifully —
          from the temples of Angkor to the highlands of Mondulkiri and the
          coastlines of Kampot.
        </p>
      </div>

      <div className="self-stretch relative h-80 rounded-4xl overflow-hidden">
        <Image
          src="/angkorwat.jpg"
          alt="Angkor Wat at sunrise, Cambodia"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="self-stretch flex flex-col justify-start items-start gap-6">
        <h2 className="text-emerald-900 dark:text-emerald-400 text-3xl font-semibold leading-10">
          Our Mission
        </h2>
        <p className="self-stretch text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          Cambodia is a country of ancient temples, misty highlands, and
          unspoiled coastlines — but planning a trip that does it justice can
          be overwhelming. GOGO was built to make that easier: curated
          destinations, day-by-day travel packages, and recommendations that
          reflect the real character of each province, all in one place.
        </p>
      </div>

      <div className="self-stretch flex flex-col justify-start items-start gap-8">
        <h2 className="text-emerald-900 dark:text-emerald-400 text-3xl font-semibold leading-10">
          What We Value
        </h2>
        <div className="self-stretch grid grid-cols-1 sm:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="p-6 bg-orange-50 dark:bg-zinc-800 rounded-3xl flex flex-col justify-start items-start gap-3"
            >
              <div className="size-12 rounded-2xl bg-emerald-900 flex items-center justify-center">
                <value.icon className="size-5 text-white" />
              </div>
              <h3 className="text-stone-900 dark:text-zinc-100 text-xl font-semibold leading-7">
                {value.title}
              </h3>
              <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="self-stretch p-8 bg-emerald-900 dark:bg-emerald-950 rounded-4xl flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex flex-col justify-start items-center sm:items-start gap-1 text-center sm:text-left">
          <h2 className="text-white text-2xl font-semibold leading-8">
            Ready to explore?
          </h2>
          <p className="text-emerald-100 text-base font-normal leading-6">
            Start with our curated destinations across Cambodia.
          </p>
        </div>
        <Link
          href="/destinations"
          className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 rounded-full text-emerald-900 dark:text-emerald-400 text-sm font-medium leading-5 tracking-tight hover:bg-emerald-50 transition-colors shrink-0"
        >
          <MapPin className="size-4" />
          Browse Destinations
        </Link>
      </div>
    </div>
  );
}
