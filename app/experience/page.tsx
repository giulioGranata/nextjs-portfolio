export const metadata = { title: "Experience" };

import { Timeline, TimelineEntry } from "@/components/ui/timeline";

const experiences = [
  {
    company: "CoreView",
    role: "Frontend Developer",
    startDate: "Oct 2026",
    endDate: "Present",
    responsibilities: [
      "I work on the Angular frontend, analysing feature requests, improving existing features and fixing bugs.",
    ],
  },
  {
    role: "Senior Front-End Developer",
    company: "Tailoor",
    location: "Milan, Italy",
    startDate: "Jun 2023",
    endDate: "Oct 2026",
    responsibilities: [
      "Worked on a React and Next.js storefront in a monorepo of micro-frontends.",
      "Built features for a browser-based 3D configurator for bespoke products.",
      "Worked on AI product imagery and subscriptions for Laike.me, as well as four dashboards.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "TuoTempo",
    location: "Bologna, Italy",
    startDate: "Dec 2021",
    endDate: "Jun 2023",
    responsibilities: [
      "Helped migrate a white-label booking interface from Backbone.js and Handlebars to React.",
      "Contributed to a shared component library documented in Storybook.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Gruppo MutuiOnline",
    location: "Milan, Italy",
    startDate: "Aug 2019",
    endDate: "Dec 2021",
    responsibilities: [
      "Developed and maintained frontend and backend features and wrote technical and testing documentation.",
    ],
  },
  {
    role: "Microsoft Dynamics CRM - Senior Analyst",
    company: "Avanade",
    location: "Milan, Italy",
    startDate: "Oct 2015",
    endDate: "Aug 2019",
    responsibilities: [
      "Maintained Microsoft Dynamics CRM 2015 and integrated it with external systems.",
    ],
  },
];

const ExperiencePage = () => {
  const timelineData: TimelineEntry[] = experiences.map((exp) => ({
    title: `${exp.startDate} – ${exp.endDate}`,
    content: (
      <div className="space-y-3 leading-7">
        <h2 className="font-heading text-2xl font-bold">{exp.company}</h2>
        <p className="font-medium">
          {exp.role}
          {exp.location && ` · ${exp.location}`}
        </p>
        <ul className="space-y-2 text-muted-foreground">
          {exp.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pt-24 space-y-12">
      <h1 className="text-4xl sm:text-5xl font-heading font-bold text-foreground">
        Experience
      </h1>
      <Timeline data={timelineData} />
    </div>
  );
};

export default ExperiencePage;
