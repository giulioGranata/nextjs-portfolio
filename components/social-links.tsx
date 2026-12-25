import { Button } from "@/components/ui/button";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
  "https://www.linkedin.com/in/giulio-granata-212687111/";
const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/giulioGranata";
const email = process.env.NEXT_PUBLIC_EMAIL;

const SocialLinks = () => {
  return (
    <div className="flex justify-center gap-1">
      {linkedinUrl && (
        <Button
          className="h-10 w-10 border bg-background"
          variant="ghost"
          size="icon"
          asChild
        >
          <a
            href={linkedinUrl}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
        </Button>
      )}
      {githubUrl && (
        <Button
          className="h-10 w-10 border bg-background"
          variant="ghost"
          size="icon"
          asChild
        >
          <a
            href={githubUrl}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="h-5 w-5" />
          </a>
        </Button>
      )}
      {email && (
        <Button
          className="h-10 w-10 border bg-background"
          variant="ghost"
          size="icon"
          asChild
        >
          <a href={`mailto:${email}`} aria-label="Email">
            <FaEnvelope className="h-5 w-5" />
          </a>
        </Button>
      )}
    </div>
  );
};

export default SocialLinks;
