"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { User, ChevronDown, LogOut } from "lucide-react";
import { getCurrentUser, clearSession } from "../lib/auth";

const navLinks = [
  { href: "/destinations", label: "Destinations" },
  { href: "/recommendations", label: "Recommendations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    // Read localStorage session after mount only, so the client's first
    // render matches the server-rendered (logged-out) markup and avoids
    // a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(getCurrentUser());
  }, [pathname]);

  useEffect(() => {
    const handleStorage = () => setUser(getCurrentUser());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setMenuOpen(false);
    router.push("/");
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-lg transition-all ${
        scrolled
          ? "bg-white/95 dark:bg-zinc-950/95 shadow-md"
          : "bg-white/80 dark:bg-zinc-950/80"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/">
          <h1 className="text-3xl font-bold text-emerald-800 dark:text-emerald-400">
            GOGO
          </h1>
        </Link>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`transition-colors ${
                isActive(link.href)
                  ? "text-emerald-800 dark:text-emerald-400 font-semibold"
                  : "text-gray-700 dark:text-zinc-300 hover:text-emerald-800 dark:hover:text-emerald-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {user ? (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex items-center gap-2 rounded-full bg-emerald-800 dark:bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-900 dark:hover:bg-emerald-500 transition-colors"
            >
              <User className="h-4 w-4" />
              <span className="max-w-30 truncate">{user.name}</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-zinc-900 shadow-lg border border-gray-100 dark:border-zinc-800 py-2">
                <Link href="/profile">
                  <div className="px-4 py-2 border-b border-gray-100 dark:border-zinc-800">
                    <p className="text-sm font-medium text-gray-900 dark:text-zinc-100 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="bg-emerald-800 dark:bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-900 dark:hover:bg-emerald-500 transition-colors"
          >
            Join GOGO
          </Link>
        )}
      </div>
    </nav>
  );
}
