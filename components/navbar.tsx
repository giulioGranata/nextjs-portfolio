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

const PageList = ({ onSelect }: { onSelect?: () => void }) => {
  const currentPath = usePathname();
  return (
    <>
      {pages.map((page) => (
        <li key={page.href}>
          <Link
            href={page.href}
            aria-current={currentPath === page.href ? "page" : undefined}
            onClick={onSelect}
            className={cn(
              "inline-flex items-center min-h-11 text-sm font-medium transition-colors hover:text-primary",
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
  const [open, setOpen] = useState(false);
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
          "flex items-center justify-between px-6 py-3 motion-safe:transition-[width,border-radius] duration-300 ease-in-out",
          "bg-background/70 backdrop-blur-md border border-border shadow-lg",
          scrolled
            ? "w-[90%] md:w-[80%] max-w-4xl rounded-full"
            : "w-[95%] md:w-[85%] rounded-2xl"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Giulio Granata home"
          className="flex items-center gap-2"
        >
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

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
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
                  <PageList onSelect={() => setOpen(false)} />
                </ul>
                <div className="flex items-center justify-between mt-4 border-t pt-4">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeSwitcher />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
