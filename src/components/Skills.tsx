import { Code2, Layout, Server, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/siteConfig";

const groupIcons: Record<string, LucideIcon> = {
  layout: Layout,
  server: Server,
  wrench: Wrench,
  code: Code2,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-surface-2/40">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Toolkit"
            title="Tools, technologies"
            accent="and fundamentals."
            subtitle="A snapshot of the languages, frameworks, databases, and tools I have worked with."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => {
            const Icon = groupIcons[group.icon] ?? Code2;
            return (
              <Reveal key={group.title} delay={0.07 * gi}>
                <div className="card card-hover h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/12 text-brand-600 dark:text-brand-300">
                      <Icon size={19} />
                    </span>
                    <h3 className="text-[17px] font-semibold">{group.title}</h3>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
