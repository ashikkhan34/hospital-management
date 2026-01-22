"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Clinic", href: "/about" },
  { name: "What we treat", href: "/treatments" },
  { name: "Prices", href: "/prices" },
];

const Navbar = () => {
  const [open, setOpen] = useState<boolean>(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-gray-800 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-white">
            Hospital
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition
                      ${
                        isActive
                          ? "bg-gray-900 text-white"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button className="rounded-md bg-gray-700 px-3 py-2 text-sm font-medium text-gray-300 hover:text-white">
              Login
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-300"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 inset-0 bg-black/40 shadow-lg
  transform transition-transform duration-300 ease-in-out
  ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <ul className="space-y-1 px-4 py-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2 text-sm font-medium
              ${
                isActive
                  ? "bg-gray-900 text-white"
                  : "text-gray-200 hover:bg-gray-700"
              }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;

// https://preview.themeforest.net/item/ocularis-doctor-clinic-template-/full_screen_preview/27065696

