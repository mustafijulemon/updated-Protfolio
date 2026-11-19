import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, MapPin, Sparkles } from "lucide-react";
import { brandIcons } from "./BrandIcons";
import { siteConfig, stats } from "../data/siteConfig";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const roles = siteConfig.roles.length ? siteConfig.roles : [siteConfig.role];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, [roles.length]);

  const initials = siteConfig.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16">
      {/* decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand-500/25 blur-[100px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-accent-400/20 blur-[110px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-pink-400/10 blur-[120px]" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="chip !py-1.5 !text-[12px] !font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {siteConfig.availability}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{siteConfig.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold text-muted sm:text-2xl"
          >
            <span>I&apos;m a</span>
            <span className="relative grid h-8 overflow-hidden">
              {roles.map((role, i) => (
                <motion.span
                  key={role}
                  className="col-start-1 row-start-1 self-center whitespace-nowrap text-brand-600 dark:text-brand-300"
                  animate={{ y: i === roleIndex ? 0 : i < roleIndex ? -34 : 34, opacity: i === roleIndex ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  {role}
                </motion.span>
              ))}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted sm:text-base"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#achievements" className="btn-primary">
              Explore CSE highlights
              <Sparkles size={16} />
            </a>
            <a href="#work" className="btn-ghost">
              <Code2 size={16} />
              View projects
            </a>
            <a href={siteConfig.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              <ExternalLink size={16} />
              View CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: EASE }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} />
              {siteConfig.location}
            </span>
            <span className="h-4 w-px bg-line" />
            <div className="flex items-center gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = brandIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2/50 text-muted transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:text-brand-500"
                  >
                    {Icon ? <Icon size={16} /> : <Sparkles size={16} />}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="card relative overflow-hidden p-7">
            <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-accent-400/20 blur-3xl" />

            <div className="relative flex items-center gap-4">
              <div className="relative">
                <span className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500 to-accent-400 blur-[2px]" />
                <span className="relative grid h-20 w-20 place-items-center rounded-3xl bg-surface-2 text-2xl font-bold text-brand-600 dark:text-brand-300">
                  {initials}
                </span>
              </div>
              <div>
                <p className="text-lg font-semibold leading-tight">{siteConfig.name}</p>
                <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
                <p className="mt-1.5 text-xs text-muted/80">{siteConfig.location}</p>
              </div>
            </div>

            <div className="relative mt-7 grid grid-cols-2 gap-3">
              {stats.slice(0, 4).map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-surface/60 px-4 py-3">
                  <p className="text-xl font-bold text-brand-600 dark:text-brand-300">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-6 flex flex-wrap gap-2">
              {["React", "TypeScript", "Node.js", "Tailwind"].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* floating badge */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 -top-6 hidden rounded-2xl border border-line bg-surface px-4 py-3 shadow-xl sm:block"
          >
            <p className="text-[11px] uppercase tracking-wider text-muted">Academic</p>
            <p className="text-lg font-bold">CGPA {stats[0].value}</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -right-6 -bottom-6 hidden rounded-2xl border border-line bg-surface px-4 py-3 shadow-xl sm:block"
          >
            <p className="text-[11px] uppercase tracking-wider text-muted">Leadership</p>
            <p className="text-lg font-bold">President 2026–27</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
