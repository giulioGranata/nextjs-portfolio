import SocialLinks from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="flex flex-col items-center justify-center pt-28 pb-10 min-h-[calc(100svh-80px)] px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        <div className="space-y-4">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20">
            Frontend Developer · Milan, Italy
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-heading font-bold tracking-tight text-foreground">
            I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-800 to-cyan-700 dark:from-teal-300 dark:to-cyan-400">
              Giulio Granata
            </span>
          </h1>
        </div>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I build web applications with Angular, React and Next.js. In over a
          decade in software, I’ve worked on everything from appointment booking
          to a 3D configurator for bespoke products.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            asChild
            size="lg"
            className="rounded-full w-full sm:w-auto font-semibold text-md h-12 px-8"
            variant="glow"
          >
            <Link href="/contact">
              Let&apos;s Talk <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full w-full sm:w-auto font-medium text-md h-12 px-6 border-primary/20 hover:bg-primary/5"
          >
            <Link href="/experience">Explore my work</Link>
          </Button>
        </div>

        <SocialLinks />
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl -z-10 opacity-20 pointer-events-none motion-safe:animate-pulse" />
    </div>
  );
};

export default Page;
