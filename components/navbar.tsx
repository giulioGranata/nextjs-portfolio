"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./theme-switcher";

const pages = [
  ["Work", "/"],
  ["Experience", "/experience"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="flex flex-wrap items-center justify-between border-b border-foreground py-2 sm:py-4">
      <Link
        href="/"
        aria-label="GG — Giulio Granata home"
        className="font-heading italic text-4xl tracking-tighter text-primary"
      >
        GG
      </Link>
      <nav
        aria-label="Main"
        className="order-last flex w-full justify-between sm:order-none sm:ml-auto sm:mr-10 sm:w-auto sm:gap-8"
      >
        {pages.map(([name, path]) => (
          <Link
            key={path}
            href={path}
            aria-current={pathname === path ? "page" : undefined}
            className="flex items-center min-h-11 text-sm hover:text-primary aria-[current=page]:underline underline-offset-[6px] decoration-primary decoration-2"
          >
            {name}
          </Link>
        ))}
      </nav>
      <ThemeSwitcher />
    </header>
  );
}
