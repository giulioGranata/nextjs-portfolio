import type { ReactNode } from "react";

export interface TimelineEntry {
  title: string;
  content: ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => (
  <ol className="ml-2 border-l border-primary/40 space-y-10">
    {data.map(({ title, content }) => (
      <li
        key={title}
        className="relative pl-6 md:pl-10 md:grid md:grid-cols-[13rem_1fr]"
      >
        <span className="absolute -left-2 top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
        <p className="mb-2 text-primary font-medium">{title}</p>
        {content}
      </li>
    ))}
  </ol>
);
