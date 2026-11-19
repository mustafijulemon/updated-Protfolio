import { Briefcase, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data/siteConfig";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative bg-surface-2/40">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Professional experience"
            title="Current roles"
            accent="and leadership."
            subtitle="Software development and content writing internships, followed by programming and student leadership experience."
          />
        </Reveal>

        <div className="relative mt-14">
          {/* timeline rail */}
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-500 via-brand-500/40 to-transparent md:left-[9px]" />

          <ol className="space-y-10">
            {experiences.map((exp, i) => (
              <li key={exp.role} className="relative pl-8 md:pl-12">
                <Reveal delay={0.05 * i}>
                  <span className="absolute left-0 top-2 grid h-4 w-4 place-items-center rounded-full border-2 border-brand-500 bg-surface md:h-5 md:w-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  </span>

                  <div className="card card-hover p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[17px] font-semibold">{exp.role}</h3>
                      <span className="chip !text-[12px]">{exp.period}</span>
                    </div>

                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] font-medium text-brand-600 dark:text-brand-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase size={14} />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-muted">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </p>

                    <p className="mt-3 text-[14px] leading-relaxed text-muted">{exp.summary}</p>

                    {exp.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
