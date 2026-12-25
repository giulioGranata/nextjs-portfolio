export const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
  "https://www.linkedin.com/in/giulio-granata-212687111/";
const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/giulioGranata";
const email = process.env.NEXT_PUBLIC_EMAIL;

export default function SocialLinks() {
  return (
    <div className="flex gap-5">
      <a className="ink py-3" href={linkedinUrl}>
        LinkedIn
      </a>
      <a className="ink py-3" href={githubUrl}>
        GitHub
      </a>
      {email && (
        <a className="ink py-3" href={`mailto:${email}`}>
          Email
        </a>
      )}
    </div>
  );
}
