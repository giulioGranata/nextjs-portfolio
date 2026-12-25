import ContactForm from "@/components/contact-form";

import { linkedinUrl } from "@/components/social-links";

export const metadata = { title: "Contact" };

const ContactPage = () => {
  const email = process.env.NEXT_PUBLIC_EMAIL;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pt-24 space-y-12">
      <h1 className="text-5xl font-heading font-bold text-foreground">
        Contact
      </h1>

      <p className="text-muted-foreground text-lg">
        Send me a message on{" "}
        <a href={linkedinUrl} className="font-semibold text-primary underline">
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
        <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <ContactForm />
        </section>
      )}
    </div>
  );
};

export default ContactPage;
