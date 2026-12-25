import ContactForm from "@/components/contact-form";

import { linkedinUrl } from "@/components/social-links";

export const metadata = { title: "Contact" };

const ContactPage = () => {
  const email = process.env.NEXT_PUBLIC_EMAIL;

  return (
    <>
      <h1 className="intro">Contact</h1>
      <div className="entry">
        <h2 className="display">Write to me</h2>
        <div>
          <p className="text-muted-foreground text-lg">
            Send me a message on{" "}
            <a
              href={linkedinUrl}
              className="font-semibold text-primary underline"
            >
              LinkedIn
            </a>
            {email && (
              <>
                {" "}
                or email{" "}
                <a
                  href={`mailto:${email}`}
                  className="break-all font-semibold text-primary underline"
                >
                  {email}
                </a>
              </>
            )}
            .
          </p>

          {process.env.GMAIL_USER && process.env.GMAIL_PASS && (
            <section className="mt-8">
              <ContactForm />
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default ContactPage;
