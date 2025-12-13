import { Separator } from "@/components/ui/separator";

const Footer = () => {
  return (
    <footer className="container mx-auto p-4">
      <Separator className="mb-8" />
      <div className="flex flex-col items-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Giulio Granata. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
