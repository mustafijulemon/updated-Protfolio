import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, siteConfig } from "../data/siteConfig";
import { useActiveSection, useScrolled } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(20);
  const active = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "glass-nav border-b border-line py-2.5" : "py-4"
      }`}
    >
      <div className="container-page flex items-center justify-between gap-4">
        <a href="#home" className="group flex items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-400 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-transform group-hover:scale-105">
            {siteConfig.name
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight sm:block">{siteConfig.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                active === link.id ? "text-brand-600 dark:text-brand-300" : "text-muted hover:text-ink"
              }`}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-brand-500/10 ring-1 ring-brand-500/20"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2/60 text-muted transition-colors hover:text-brand-500"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.22 }}
                className="grid place-items-center"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Hello Mustafijul")}`}
            className="btn-primary hidden !px-5 !py-2.5 !text-sm sm:inline-flex"
          >
            Email me
          </a>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface-2/60 text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-[62px] bottom-0 z-40 overflow-y-auto bg-surface md:hidden"
          >
            <nav className="container-page flex flex-col py-5" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-3.5 text-[16px] font-medium transition-colors ${
                    active === link.id
                      ? "bg-brand-500/12 text-brand-600 dark:text-brand-300"
                      : "text-muted"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Hello Mustafijul")}`}
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 justify-center"
              >
                Email me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
