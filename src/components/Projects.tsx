import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects, type Project } from "../data/siteConfig";

type Filter = "all" | Project["category"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web apps" },
  { id: "tooling", label: "Tooling" },
  { id: "design", label: "Design systems" },
  { id: "mobile", label: "Mobile / PWA" },
];

const gradients: Record<string, string> = {
  web: "from-brand-500 via-brand-600 to-accent-500",
  tooling: "from-accent-500 via-cyan-500 to-brand-400",
  design: "from-pink-400 via-fuchsia-500 to-brand-500",
  mobile: "from-emerald-500 via-teal-400 to-accent-400",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <div
        className={`relative h-40 overflow-hidden bg-gradient-to-br ${
          gradients[project.category] ?? gradients.web
        }`}
      >
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:18px_18px]" />
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
        <div className="absolute inset-0 flex items-center justify-between px-5">
          <span className="rounded-full bg-black/25 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
              Featured
            </span>
          )}
        </div>
        <span className="absolute bottom-4 left-5 font-display text-5xl font-bold text-white/25">
          {project.title.charAt(0)}
        </span>
        {project.year && (
          <span className="absolute bottom-5 right-5 text-xs font-medium text-white/80">{project.year}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[17px] font-semibold leading-snug">{project.title}</h3>
        <p className="mt-1 text-[13px] font-medium text-brand-600 dark:text-brand-300">{project.tagline}</p>
        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="chip !px-2.5 !py-1 !text-[11.5px]">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-[13px] font-medium">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-600"
            >
              <ExternalLink size={14} />
              Live Site
            </a>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-muted transition-all hover:-translate-y-0.5 hover:border-brand-400/60 hover:text-brand-500"
            >
              <FolderGit2 size={14} />
              Source Code
            </a>
          )}
          <a
            href="#contact"
            className="ml-auto inline-flex items-center gap-1 text-muted transition-colors hover:text-brand-500"
          >
            Discuss
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="section-pad relative">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Academic and personal"
              accent="project work."
              subtitle="A selection of live applications and source-code projects, including my portfolio, internship assignments, club management, and healthcare applications."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                    filter === f.id
                      ? "border-brand-500 bg-brand-500 text-white shadow-lg shadow-brand-500/25"
                      : "border-line bg-surface-2/60 text-muted hover:border-brand-400/60 hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
