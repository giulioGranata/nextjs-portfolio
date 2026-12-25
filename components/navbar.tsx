"use client";

import Link from "next/link";
import Image from "next/image";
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
    <header className="border-b bg-background">
      <div className="frame flex flex-wrap items-center justify-between pt-2 sm:pt-0">
        <Link
          href="/"
          aria-label="Giulio Granata home"
          className="inline-flex items-center gap-2 font-heading font-bold tracking-tight"
        >
          <Image
            src="/gg-logo.svg"
            alt=""
            width={38}
            height={38}
            className="dark:invert"
          />
          Giulio Granata
        </Link>
        <nav
          aria-label="Main"
          className="order-last flex w-full justify-between sm:order-none sm:ml-auto sm:mr-8 sm:w-auto sm:gap-7"
        >
          {pages.map(([name, path]) => (
            <Link
              key={path}
              href={path}
              aria-current={pathname === path ? "page" : undefined}
              className="flex items-center min-h-12 sm:min-h-[72px] border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary"
            >
              {name}
            </Link>
          ))}
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
