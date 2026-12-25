import {
  ArrowRight,
  Box,
  CalendarDays,
  PanelsTopLeft,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import SocialLinks from "@/components/social-links";

const projects = [
  {
    title: "3D product configurator",
    company: "Tailoor",
    icon: Box,
    description:
      "I worked on a configurator that previews bespoke products directly in the browser. The storefront used React and Next.js, with multiple micro-frontends sharing a monorepo.",
    tech: ["React", "Next.js", "Micro-frontends"],
  },
  {
    title: "Patient booking",
    company: "TuoTempo",
    icon: CalendarDays,
    description:
      "I helped move a white-label booking flow from Backbone.js and Handlebars to React. We documented shared components in Storybook so different booking screens could use the same controls.",
    tech: ["React", "Storybook", "Backbone.js"],
  },
  {
    title: "Product imagery and subscriptions",
    company: "Laike.me at Tailoor",
    icon: PanelsTopLeft,
    description:
      "I worked on the interfaces for generating product images with AI and managing subscriptions. My work at Tailoor also covered four dashboards.",
    tech: [],
  },
];

export default function Home() {
  return (
    <div className="split">
      <div className="profile">
        <h1>Giulio Granata</h1>
        <p className="mt-2 text-2xl font-heading font-medium tracking-tight text-primary">
          Frontend developer
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={16} aria-hidden="true" /> Milan, Italy
        </p>
        <p className="mt-6 max-w-sm leading-7 text-muted-foreground">
          I’ve spent over a decade in software. At{" "}
          <strong className="font-semibold text-foreground">CoreView</strong>, I
          work on the Angular frontend, improving features and fixing bugs.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:underline"
            href="/contact"
          >
            Get in touch <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <SocialLinks />
        </div>
      </div>
      <section aria-labelledby="projects">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-5">
          <h2 id="projects" className="text-xl">
            Selected work
          </h2>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Experience <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {projects.map(({ title, icon: Icon, company, description, tech }) => (
          <article
            key={title}
            className="grid grid-cols-[auto_1fr] gap-4 border-b py-7 last:border-0 sm:gap-5"
          >
            <Icon
              size={25}
              strokeWidth={1.6}
              aria-hidden="true"
              className="mt-1 text-primary"
            />
            <div>
              <h3 className="text-xl leading-tight sm:text-2xl">{title}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{company}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {description}
              </p>
              {tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tech.map((tool) => (
                    <li
                      key={tool}
                      className="rounded bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
