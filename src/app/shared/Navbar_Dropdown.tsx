


"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

/* =======================
   Types
======================= */
interface SubItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href?: string;
  children?: SubItem[];
}

/* =======================
   Navigation Data
======================= */
const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Clinic", href: "/about" },
  { name: "What we treat", href: "/treatments" },

  {
    name: "Blog",
    children: [
      { name: "Health Tips", href: "/blog/health-tips" },
      { name: "Doctors", href: "/blog/doctors" },
      { name: "News", href: "/blog/news" },
    ],
  },

  { name: "Prices", href: "/prices" },
];

/* =======================
   Component
======================= */
const Navbar_Dropdown = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-gray-800 shadow-sm">
      {/* Top Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-white">
            Hospital
          </Link>

          {/* ================= Desktop Menu ================= */}
          <ul className="hidden md:flex gap-4">
            {navItems.map((item) => {
              const isActive =
                item.href && pathname.startsWith(item.href);

              return (
                <li key={item.name} className="relative group">
                  {/* Main item */}
                  {item.href ? (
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
                  ) : (
                    <span className="cursor-pointer rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white">
                      {item.name}
                    </span>
                  )}

                  {/* Dropdown (Desktop) */}
                  {item.children && (
                    <ul
                      className="absolute left-0 mt-2 w-48 rounded-md bg-white shadow-lg
                      opacity-0 invisible group-hover:opacity-100 group-hover:visible
                      transition-all duration-200"
                    >
                      {item.children.map((sub) => (
                        <li key={sub.name}>
                          <Link
                            href={sub.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button className="rounded-md bg-gray-700 px-3 py-2 text-sm font-medium text-gray-300 hover:text-white">
              Login
            </button>

            {/* Mobile Toggle */}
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

      {/* ================= Mobile Overlay ================= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ================= Mobile Drawer ================= */}
      <div
        className={`md:hidden fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-gray-800 shadow-lg
        transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <ul className="space-y-1 px-4 py-3">
          {navItems.map((item) => {
            const isActive =
              item.href && pathname.startsWith(item.href);

            return (
              <li key={item.name}>
                {/* Parent */}
                <div
                  className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-gray-200 hover:bg-gray-700"
                  onClick={() => {
                    if (item.children) {
                      setOpenSub(
                        openSub === item.name ? null : item.name
                      );
                    } else {
                      setOpen(false);
                    }
                  }}
                >
                  {item.href ? (
                    <Link href={item.href}>{item.name}</Link>
                  ) : (
                    <span>{item.name}</span>
                  )}

                  {item.children && (
                    <span>{openSub === item.name ? "−" : "+"}</span>
                  )}
                </div>

                {/* Submenu (Mobile) */}
                {item.children && openSub === item.name && (
                  <ul className="ml-4 mt-1 space-y-1">
                    {item.children.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-gray-700"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};

export default Navbar_Dropdown;
