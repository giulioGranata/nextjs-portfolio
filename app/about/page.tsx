import Link from "next/link";
export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <h1 className="intro">
        About <em>me</em>
      </h1>
      <section className="entry">
        <h2 className="display">Milan, Italy</h2>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            Ciao, I’m Giulio. I started out in 2015 connecting Microsoft
            Dynamics CRM to other systems. After a few years working across the
            stack, I chose to focus on the part of the software people use
            directly.
          </p>
          <p>
            At TuoTempo, I worked on how patients book a visit. At Tailoor,
            the interface showed a product changing in 3D as a customer
            customised it. These days I work on Angular features and bug fixes
            at CoreView.
          </p>
          <Link className="ink inline-block" href="/experience">
            Full experience
          </Link>
        </div>
      </section>
      <section className="entry">
        <h2 className="display">Tools I use</h2>
        <dl className="space-y-5">
          {[
            ["Frontend", "TypeScript, JavaScript, Angular, React, Next.js"],
            [
              "Interface development",
              "Storybook, Tailwind CSS, responsive design and accessibility",
            ],
            [
              "Application development",
              "Redux, Zustand, Node.js and REST APIs",
            ],
            ["Delivery", "Git and CI/CD"],
          ].map(([area, skills]) => (
            <div key={area}>
              <dt className="font-medium">{area}</dt>
              <dd className="mt-1 text-muted-foreground">{skills}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
