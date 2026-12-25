export const metadata = { title: "Experience" };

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

export default function ExperiencePage() {
  return (
    <div className="split">
      <div className="profile">
        <h1>Experience</h1>
        <p className="mt-4 text-primary">2015 – Present</p>
      </div>
      <div className="divide-y">
        {experiences.map((exp) => (
          <article className="py-8 first:pt-0" key={exp.company}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl">{exp.company}</h2>
              <p className="font-mono text-sm text-muted-foreground">
                {exp.startDate} – {exp.endDate}
              </p>
            </div>
            <p className="mt-2 font-medium text-primary">
              {exp.role}
              {exp.location && ` · ${exp.location}`}
            </p>
            <ul className="copy mt-4 space-y-2">
              {exp.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
