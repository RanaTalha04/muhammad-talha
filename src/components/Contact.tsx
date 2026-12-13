import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { site } from "@/data/site";
import Todo from "@/components/Todo";
import { HONEYPOT, isBot, validate, type Errors, type Fields, type Status } from "@/lib/contact";

// EmailJS identifiers. The public key is meant to be exposed in the browser.
const EMAILJS = {
  serviceId: "service_35l4zvu",
  templateId: "template_4bbdqll",
  publicKey: "2WyX8kGZveLJGiwx_",
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, external: false },
  ...(site.whatsapp
    ? [{ label: "WhatsApp", value: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}`, external: true }]
    : []),
  { label: "LinkedIn", value: site.linkedin.handle, href: site.linkedin.url, external: true },
  { label: "GitHub", value: site.github.handle, href: site.github.url, external: true },
  ...(site.freelanceUrl
    ? [{ label: "Freelance", value: new URL(site.freelanceUrl).hostname, href: site.freelanceUrl, external: true }]
    : []),
];

const Contact = () => {
  const { toast } = useToast();
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((err) => ({ ...err, [name]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    if (isBot(honeypot)) {
      setStatus("success");
      setFields({ name: "", email: "", message: "" });
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: fields.name.trim(),
          from_email: fields.email.trim(),
          message: fields.message.trim(),
          time: new Date().toLocaleString(),
        },
        EMAILJS.publicKey,
      );
      setStatus("success");
      setFields({ name: "", email: "", message: "" });
      toast({ title: "Message sent", description: "Thanks for reaching out. I'll reply soon." });
    } catch {
      setStatus("error");
      toast({
        title: "Message not sent",
        description: "Something went wrong. Please try again or email me directly.",
        variant: "destructive",
      });
    }
  };

  const fieldProps = (name: keyof Fields) => ({
    id: `contact-${name}`,
    name,
    value: fields[name],
    onChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: "bg-card text-base",
  });

  const fieldError = (name: keyof Fields) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const sending = status === "sending";

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="06"
          label="Contact"
          id="contact-title"
          title="Contact"
          lede="If you're hiring, or you need something built (a chatbot for your documents, Urdu text analysis, or an AI tool for your team), email me or send a WhatsApp message. I usually reply within a day."
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ul className="border-t border-border">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[6rem_1fr_auto] items-center gap-4 border-b border-border py-5 transition-colors hover:text-primary"
                  >
                    <span className="label">{c.label}</span>
                    <span className="truncate font-medium">{c.value}</span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden
                      className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                    {c.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            {!site.whatsapp && (
              <>
                <Todo>WhatsApp number (site.whatsapp) to show a WhatsApp button</Todo>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  Best reached by{" "}
                  <a className="text-link text-foreground" href={`mailto:${site.email}`}>
                    email
                  </a>{" "}
                  or WhatsApp. My number is on my{" "}
                  <a className="text-link text-foreground" href={site.resume.path} target="_blank" rel="noopener noreferrer">
                    resume
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </p>
              </>
            )}
            {!site.freelanceUrl && <Todo>Upwork/Fiverr profile URL (site.freelanceUrl), or remove this note</Todo>}
            <p className="label mt-4">{site.location}</p>
          </div>

          <form noValidate onSubmit={onSubmit} className="space-y-5 lg:col-span-7" aria-describedby="contact-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <Input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps("email")} />
                {fieldError("email")}
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <Textarea rows={6} placeholder="What are you working on?" {...fieldProps("message")} />
              {fieldError("message")}
            </div>

            {/* Honeypot: hidden from people and screen readers; see isBot(). */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`contact-${HONEYPOT}`}>Leave this field empty</label>
              <input
                id={`contact-${HONEYPOT}`}
                name={HONEYPOT}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" size="lg" disabled={sending} className="h-12 px-6">
                {sending ? <Loader2 className="animate-spin" aria-hidden /> : <Send aria-hidden />}
                {sending ? "Sending…" : "Send message"}
              </Button>
              <p id="contact-status" role="status" aria-live="polite" className="text-sm">
                {status === "success" && <span className="text-primary">Message sent. Thank you!</span>}
                {status === "error" && (
                  <span className="text-destructive">
                    Couldn't send your message. Please try again or email{" "}
                    <a className="text-link" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
