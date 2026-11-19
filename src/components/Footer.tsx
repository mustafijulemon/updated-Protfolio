import { ArrowUp } from "lucide-react";
import { brandIcons } from "./BrandIcons";
import { navLinks, siteConfig } from "../data/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-2/40">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-400 text-sm font-bold text-white">
                {siteConfig.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </span>
              <span className="text-[15px] font-semibold">{siteConfig.name}</span>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              {siteConfig.role} and CSE student at BUBT, based in {siteConfig.location}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Navigate</p>
              <ul className="mt-3 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-[13.5px] text-muted transition-colors hover:text-brand-500"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Contact</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[13.5px] text-muted transition-colors hover:text-brand-500"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="text-[13.5px] text-muted transition-colors hover:text-brand-500"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="text-[13.5px] text-muted">{siteConfig.location}</li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Social</p>
              <div className="mt-3 flex gap-2.5">
                {siteConfig.socials.map((social) => {
                  const Icon = brandIcons[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:text-brand-500"
                    >
                      {Icon && <Icon size={15} />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-[12.5px] text-muted">
            © {year} {siteConfig.name}. Built with React, Tailwind CSS & Vercel.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[12.5px] font-medium text-muted transition-all hover:-translate-y-0.5 hover:text-brand-500"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
