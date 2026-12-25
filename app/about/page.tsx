import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export const metadata = { title: "About" };

const skills = [
  "Angular",
  "Storybook",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "REST APIs",
  "Git",
  "CI/CD",
  "Responsive Design",
  "Performance Optimization",
  "Accessibility",
  "State Management (Redux, Zustand)",
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pt-24 space-y-12">
      <h1 className="text-5xl font-heading font-bold text-foreground">
        About me
      </h1>
      <Card className="text-lg leading-8">
        <CardHeader>
          <CardTitle className="font-bold">Who am I?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Ciao! I’m Giulio, a frontend developer based in Milan. I started
            working in software in 2015, integrating Microsoft Dynamics CRM with
            other systems. After a few years in full-stack development, I
            focused on the part people interact with directly.
          </p>
          <p>
            At TuoTempo, that meant booking a medical appointment. At Tailoor,
            it meant seeing a custom product take shape in 3D. Today I work on
            the Angular frontend at CoreView.
          </p>
        </CardContent>
      </Card>

      <Card className="text-lg leading-8">
        <CardHeader>
          <CardTitle className="font-bold">Skills & Expertise</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-lg">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button asChild size="lg" className="text-lg">
          <Link href="/contact">Get in Touch</Link>
        </Button>
      </div>
    </div>
  );
}
