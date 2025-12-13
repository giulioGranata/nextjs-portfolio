"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeSwitcher from "./theme-switcher";

const pages = [
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

const PageList = () => {
  const currentPath = usePathname();
  return (
    <>
      {pages.map((page) => (
        <li key={page.href}>
          <Link
            href={page.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              currentPath === page.href
                ? "text-primary font-bold"
                : "text-muted-foreground"
            )}
          >
            {page.name}
          </Link>
        </li>
      ))}
    </>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4">
      <nav
        className={cn(
          "flex items-center justify-between px-6 py-3 transition-all duration-300 ease-in-out",
          "bg-background/70 backdrop-blur-md border border-border shadow-lg",
          scrolled
            ? "w-[90%] md:w-[70%] lg:w-[50%] rounded-full"
            : "w-[95%] md:w-[85%] rounded-2xl"
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-primary/20">
            <Image
              src="/gg-logo.svg"
              alt="Giulio Granata"
              fill
              className="object-cover dark:invert"
            />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight hidden sm:block">
            Giulio Granata
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          <PageList />
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <ThemeSwitcher />
          </div>
          <div className="hidden md:block">
            <Button asChild size="sm" variant="glow" className="rounded-full">
              <Link href="/contact">Hire Me</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <MenuIcon className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="text-left font-heading text-2xl font-bold">
                Menu
              </SheetTitle>
              <SheetDescription className="text-left mb-6">
                Navigate through the portfolio
              </SheetDescription>
              <nav className="flex flex-col gap-4">
                <ul className="flex flex-col gap-4">
                  <PageList />
                </ul>
                <div className="flex items-center justify-between mt-4 border-t pt-4">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeSwitcher />
                </div>
                <Button asChild className="w-full mt-2" variant="glow">
                  <Link href="/contact">Hire Me</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
