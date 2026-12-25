import ContactForm from "@/components/contact-form";

import { linkedinUrl } from "@/components/social-links";

export const metadata = { title: "Contact" };

const ContactPage = () => {
  const email = process.env.NEXT_PUBLIC_EMAIL;

  return (
    <div className="split">
      <h1 className="profile">Contact</h1>
      <div>
        <h2 className="mb-4 text-2xl">Get in touch</h2>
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
  );
};

export default ContactPage;
