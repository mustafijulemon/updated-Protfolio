import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { brandIcons } from "./BrandIcons";
import { siteConfig } from "../data/siteConfig";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("That email address doesn't look right.");
      return;
    }

    setStatus("sending");

    // 1) If a Formspree endpoint is configured, POST the form.
    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(e.currentTarget as HTMLFormElement),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        return;
      } catch {
        setError("Something went wrong sending the form. Please email me directly.");
        setStatus("error");
        return;
      }
    }

    // 2) Fallback: open the visitor's mail client with the details prefilled.
    const subject = `Project enquiry from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: siteConfig.email, action: "copy" },
    { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: siteConfig.location },
  ];

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      </div>

      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build"
            accent="something great."
            subtitle="For a project, collaboration, debate, or just a question, feel free to get in touch."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact details */}
          <Reveal>
            <div className="card flex h-full flex-col gap-4 p-6">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-500/12 text-brand-600 dark:text-brand-300">
                      <Icon size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-muted">{item.label}</p>
                      <p className="truncate text-[14.5px] font-medium">{item.value}</p>
                    </div>
                    {item.action === "copy" && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          copyEmail();
                        }}
                        className="ml-auto rounded-lg p-2 text-muted transition-colors hover:text-brand-500"
                        aria-label="Copy email address"
                      >
                        {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                      </button>
                    )}
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block rounded-2xl transition-opacity hover:opacity-80">
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}

              <div className="mt-2 border-t border-line pt-5">
                <p className="text-[11px] uppercase tracking-wider text-muted">Find me online</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {siteConfig.socials.map((social) => {
                    const Icon = brandIcons[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        aria-label={social.label}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/60 px-4 py-2 text-[13px] font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:text-brand-500"
                      >
                        {Icon && <Icon size={15} />}
                        {social.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                <p className="text-[13.5px] font-medium text-emerald-700 dark:text-emerald-300">
                  {siteConfig.availability}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">
                  Prefer email? {siteConfig.email} — best for detailed briefs.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="card h-full p-6 sm:p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-medium">Your name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-2 w-full rounded-xl border border-line bg-surface-2/50 px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400"
                  />
                </label>

                <label className="block">
                  <span className="text-[13px] font-medium">Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="jane@company.com"
                    className="mt-2 w-full rounded-xl border border-line bg-surface-2/50 px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400"
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="text-[13px] font-medium">Project details</span>
                <textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell me about your idea, timeline and budget range..."
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-surface-2/50 px-4 py-3 text-[14.5px] outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400"
                />
              </label>

              {error && (
                <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-[13.5px] text-rose-600 dark:text-rose-300">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Send message"}
                  <Send size={15} />
                </button>

                <AnimatePresence>
                  {status === "sent" && (
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2 text-[13.5px] font-medium text-emerald-600 dark:text-emerald-400"
                    >
                      <Check size={15} />
                      Thanks! Your email client is opening — send it across.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-5 text-[12.5px] text-muted">
                {siteConfig.formEndpoint
                  ? "Your message goes straight to my inbox."
                  : "Tip: this opens your default email app with everything pre-filled."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
