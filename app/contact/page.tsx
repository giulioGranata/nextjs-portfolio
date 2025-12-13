import ContactForm from "@/components/contact-form";

const ContactPage = () => {
  const email = process.env.NEXT_PUBLIC_EMAIL;

  return (
    <div className="container mx-auto px-4 py-8 pt-24 space-y-12">
      <h1 className="text-5xl font-heading font-bold text-foreground">
        Contact
      </h1>

      <p className="text-muted-foreground text-lg">
        Get in touch or shoot me an email directly on{" "}
        <a
          href={`mailto:${email}`}
          className="font-semibold text-primary hover:underline"
        >
          {email}
        </a>
      </p>

      <section className="max-w-2xl bg-card border border-border rounded-xl p-6 shadow-sm">
        <ContactForm />
      </section>
    </div>
  );
};

export default ContactPage;
