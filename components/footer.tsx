import SocialLinks from "./social-links";
export default function Footer() {
  return (
    <footer className="mt-16 flex flex-wrap items-center justify-between gap-x-4 border-t border-foreground py-5 text-sm">
      <p>© {new Date().getFullYear()} Giulio Granata</p>
      <SocialLinks />
    </footer>
  );
}
