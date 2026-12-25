import Link from "next/link";
export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="split">
      <div className="profile">
        <h1>About me</h1>
        <p className="mt-4 text-primary">Giulio Granata · Milan, Italy</p>
      </div>
      <div className="space-y-7">
        <h2 className="text-2xl">From integrations to interfaces</h2>
        <p className="copy">
          I started in 2015 integrating Microsoft Dynamics CRM with other
          systems. After a few years working across the stack, I decided to
          focus on the part of the software people interact with directly.
        </p>
        <p className="copy">
          At TuoTempo, different healthcare providers needed their own version
          of a booking interface. At Tailoor, customers needed to see how their
          choices changed a product in 3D. Today I work with Angular at
          CoreView.
        </p>
        <h2 className="border-t pt-7 text-2xl">Tools I use</h2>
        <dl className="space-y-4">
          {[
            [
              "Interfaces",
              "Angular, React, Next.js, TypeScript and JavaScript",
            ],
            [
              "Components",
              "Storybook, Tailwind CSS, responsive design and accessibility",
            ],
            [
              "Data and delivery",
              "Redux, Zustand, Node.js, REST APIs, Git and CI/CD",
            ],
          ].map(([area, tools]) => (
            <div key={area}>
              <dt className="font-semibold">{area}</dt>
              <dd className="copy">{tools}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/experience"
          className="inline-block text-primary underline underline-offset-4"
        >
          See my experience
        </Link>
      </div>
    </div>
  );
}
