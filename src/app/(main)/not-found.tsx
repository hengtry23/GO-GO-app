import Link from "next/link";
import type { Metadata } from "next";
import { Compass, Home, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function NotFound() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-10 xl:px-16 pt-32 pb-24 flex flex-col items-center text-center gap-8">
      <div className="relative flex items-center justify-center size-28 rounded-4xl bg-orange-50 dark:bg-zinc-800">
        <Compass className="size-14 text-emerald-900 dark:text-emerald-400" />
      </div>

      <div className="flex flex-col items-center gap-3">
        <p className="text-emerald-900 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wide">
          Error 404
        </p>
        <h1 className="text-stone-900 dark:text-zinc-100 text-4xl md:text-5xl font-bold leading-tight">
          This trail doesn&apos;t exist
        </h1>
        <p className="max-w-md text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          We couldn&apos;t find the page you&apos;re looking for. It may have
          been moved, renamed, or never existed.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 px-6 py-3 bg-emerald-900 dark:bg-emerald-600 rounded-full text-white text-sm font-medium leading-5 tracking-tight hover:bg-emerald-800 dark:hover:bg-emerald-500 transition-colors"
        >
          <Home className="size-4" />
          Back to Home
        </Link>
        <Link
          href="/destinations"
          className="flex items-center gap-2 px-6 py-3 bg-stone-200/60 dark:bg-zinc-800 rounded-full text-stone-900 dark:text-zinc-100 text-sm font-medium leading-5 tracking-tight hover:bg-stone-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <Search className="size-4" />
          Explore Destinations
        </Link>
      </div>
    </div>
  );
}
