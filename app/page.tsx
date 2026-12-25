import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const work = [
  {
    title: "Bespoke in 3D",
    company: "Tailoor",
    context:
      "A browser-based configurator that lets customers see a custom product take shape as they choose its details.",
    href: "/experience#tailoor",
  },
  {
    title: "Laike.me",
    company: "Tailoor",
    context:
      "Tools for generating product photography with AI, from the image creation interface to subscription management.",
    href: "/experience#tailoor",
  },
  {
    title: "Patient booking",
    company: "TuoTempo",
    context:
      "One booking flow for different healthcare providers, built with shared React components and a white-label interface.",
    href: "/experience#tuotempo",
  },
];

export default function Home() {
  return (
    <>
      <header className="intro">
        <h1>
          Giulio <em>Granata</em>
        </h1>
        <div className="mt-7 grid gap-4 md:grid-cols-[44%_1fr] md:gap-0">
          <p className="text-lg font-medium tracking-tight">
            Frontend developer
            <br />
            Milan, Italy
          </p>
          <p className="text-lg leading-relaxed tracking-tight sm:text-xl">
            I’ve spent over a decade in software, working on everything from
            medical bookings to made-to-order products. Today I work on the
            Angular frontend at{" "}
            <Link className="ink" href="/experience#coreview">
              CoreView
            </Link>
            .
          </p>
        </div>
      </header>
      <section aria-labelledby="work">
        <h2 id="work" className="label border-b border-foreground pb-3">
          Selected work
        </h2>
        <ol>
          {work.map(({ title, company, context, href }, index) => (
            <li key={title} className="border-b">
              <Link href={href} className="project group">
                <span className="label text-primary" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="display group-hover:text-primary">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {company}
                  </p>
                </div>
                <p className="col-start-2 row-start-2 leading-relaxed text-muted-foreground md:col-start-3 md:row-start-1">
                  {context}
                </p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="col-start-3 row-start-1 justify-self-end group-hover:text-primary md:col-start-4"
                />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
