"use client";

import { sendEmail } from "@/app/lib/actions";
import { FormState } from "@/app/lib/definitions";
import { Button } from "@/components/ui/button";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

const initialState: FormState = {
  message: "",
  success: undefined,
  timeStamp: 0,
};

const ContactForm = () => {
  const [state, formAction, isPending] = useActionState(
    sendEmail,
    initialState
  );

  useEffect(() => {
    if (state.success === true) {
      toast.success("Success!", {
        description: state.message,
        duration: 3000,
        position: "top-center",
      });
    }

    if (state.success === false) {
      toast.error("Error!", {
        description: state.message,
        duration: 3000,
        position: "top-center",
      });
    }
  }, [state]);

  return (
    <form className="space-y-6 rounded-xl" action={formAction}>
      <div>
        <input
          type="text"
          name="name"
          required
          aria-label="Your Name"
          placeholder="Your Name"
          className="w-full rounded-md border border-muted-foreground bg-background px-4 py-3 placeholder:text-muted-foreground focus:outline-primary"
          disabled={isPending}
        />
      </div>
      <div>
        <input
          type="email"
          name="email"
          required
          aria-label="Your Email"
          placeholder="Your Email"
          className="w-full rounded-md border border-muted-foreground bg-background px-4 py-3 placeholder:text-muted-foreground focus:outline-primary"
          disabled={isPending}
        />
      </div>
      <div>
        <input
          type="text"
          name="subject"
          required
          aria-label="Subject"
          placeholder="Subject"
          className="w-full rounded-md border border-muted-foreground bg-background px-4 py-3 placeholder:text-muted-foreground focus:outline-primary"
          disabled={isPending}
        />
      </div>
      <div>
        <textarea
          name="message"
          rows={5}
          required
          aria-label="Your Message"
          placeholder="Your Message"
          className="w-full rounded-md border border-muted-foreground bg-background px-4 py-3 placeholder:text-muted-foreground focus:outline-primary"
          disabled={isPending}
        />
      </div>
      <div className="flex w-full justify-center lg:justify-end">
        <Button disabled={isPending} type="submit">
          Send Message
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
