import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Compass, Home } from "lucide-react";
import { THEME_INIT_SCRIPT } from "../lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Page Not Found | GOGO",
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full min-h-screen flex flex-col items-center justify-center px-6 text-center gap-8">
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
            We couldn&apos;t find the page you&apos;re looking for. It may
            have been moved, renamed, or never existed.
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 px-6 py-3 bg-emerald-900 dark:bg-emerald-600 rounded-full text-white text-sm font-medium leading-5 tracking-tight hover:bg-emerald-800 dark:hover:bg-emerald-500 transition-colors"
        >
          <Home className="size-4" />
          Back to Home
        </Link>
      </body>
    </html>
  );
}
