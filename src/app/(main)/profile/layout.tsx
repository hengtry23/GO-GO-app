"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Map,
  Bookmark,
  Route,
  FileText,
  Wallet,
  Settings,
  LifeBuoy,
  User as UserIcon,
} from "lucide-react";
import { getCurrentUser, type StoredUser } from "../../../lib/auth";
import { ProfileUserContext } from "../../../lib/profileContext";

const sidebarNavItems = [
  { label: "My Trips", href: "/profile/trips", icon: Map },
  { label: "Profile", href: "/profile", icon: UserIcon },
  { label: "Saved Places", href: "/profile/saved", icon: Bookmark },
  { label: "Route Map", href: "/profile/route-map", icon: Route },
  { label: "Documents", href: "/profile/documents", icon: FileText },
  { label: "Budget", href: "/profile/budget", icon: Wallet },
];

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<StoredUser | null | undefined>(undefined);

  useEffect(() => {
    // Read localStorage session after mount only, so the client's first
    // render matches the server-rendered markup and avoids a hydration
    // mismatch.
    const current = getCurrentUser();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(current);
    if (!current) {
      router.replace("/login");
    }
  }, [router]);

  if (!user) {
    return null;
  }

  return (
    <ProfileUserContext.Provider value={user}>
      <div className="self-stretch flex flex-col lg:flex-row justify-center items-start">
        <aside className="w-full lg:w-64 px-4 pt-24 pb-4 bg-orange-50 dark:bg-zinc-800 flex flex-col justify-start items-start gap-2 lg:min-h-screen">
          <div className="self-stretch pb-6 flex flex-col justify-start items-start">
            <div className="self-stretch px-4 flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex justify-start items-center gap-3">
                <div className="relative size-12 shrink-0 rounded-xl bg-emerald-900 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-col justify-start items-start min-w-0">
                  <div className="text-emerald-900 dark:text-emerald-400 text-base font-normal leading-5 truncate w-full">
                    {user.name}
                  </div>
                  <div className="text-neutral-700 dark:text-zinc-400 text-xs font-normal leading-4 truncate w-full">
                    {user.email}
                  </div>
                </div>
              </div>
              <Link
                href="/destinations"
                className="self-stretch py-2 bg-amber-800 rounded-xl flex justify-center items-center text-white text-sm font-medium leading-5 tracking-tight hover:bg-amber-900 transition-colors"
              >
                Plan New Trip
              </Link>
            </div>
          </div>

          <nav className="self-stretch flex flex-col justify-start items-start gap-1">
            {sidebarNavItems.map((item) => {
              const isActive = pathname === item.href;
              const isImplemented =
                item.href === "/profile" ||
                item.href === "/profile/saved" ||
                item.href === "/profile/trips";

              if (!isImplemented) {
                return (
                  <div
                    key={item.label}
                    className="self-stretch px-2 flex flex-col justify-start items-start"
                  >
                    <div className="self-stretch px-4 py-3 rounded-xl flex justify-start items-center gap-3 text-neutral-400">
                      <item.icon className="size-5 shrink-0" />
                      <span className="text-sm font-medium leading-5 tracking-tight">
                        {item.label}
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.label}
                  className="self-stretch px-2 flex flex-col justify-start items-start"
                >
                  <Link
                    href={item.href}
                    className={`self-stretch px-4 py-3 rounded-xl flex justify-start items-center gap-3 transition-colors ${
                      isActive
                        ? "bg-orange-400 text-amber-900"
                        : "text-neutral-700 dark:text-zinc-400 hover:bg-orange-100"
                    }`}
                  >
                    <item.icon className="size-5 shrink-0" />
                    <span className="text-sm font-medium leading-5 tracking-tight">
                      {item.label}
                    </span>
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="self-stretch flex-1 flex flex-col justify-end items-start">
            <div className="self-stretch pt-4 border-t border-stone-300/30 dark:border-zinc-800 flex flex-col justify-start items-start gap-1">
              <div className="self-stretch px-2 flex flex-col justify-start items-start">
                <div className="self-stretch px-4 py-3 rounded-xl flex justify-start items-center gap-3 text-neutral-400">
                  <Settings className="size-5" />
                  <span className="text-sm font-medium leading-5 tracking-tight">
                    Settings
                  </span>
                </div>
              </div>
              <div className="self-stretch px-2 flex flex-col justify-start items-start">
                <div className="self-stretch px-4 py-3 rounded-xl flex justify-start items-center gap-3 text-neutral-400">
                  <LifeBuoy className="size-5" />
                  <span className="text-sm font-medium leading-5 tracking-tight">
                    Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 self-stretch w-full max-w-6xl px-6 md:px-10 xl:px-16 pt-12 lg:pt-32 pb-12 flex flex-col justify-start items-start gap-12">
          {children}
        </div>
      </div>
    </ProfileUserContext.Provider>
  );
}
