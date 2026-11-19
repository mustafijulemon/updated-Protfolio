import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { about, education, siteConfig } from "../data/siteConfig";

export default function About() {
  const initials = siteConfig.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section id="about" className="section-pad relative">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="About me"
            title="Beyond the code,"
            accent="people, ideas, leadership."
            subtitle={about.body}
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Portrait / monogram */}
          <Reveal>
            <div className="card relative overflow-hidden p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500/90 via-brand-600 to-accent-500/80">
                {siteConfig.avatarUrl ? (
                  <img
                    src={siteConfig.avatarUrl}
                    alt={siteConfig.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-6xl font-bold text-white/90">
                    {initials}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <p className="text-sm font-semibold text-white">{siteConfig.name}</p>
                  <p className="text-xs text-white/75">{siteConfig.role}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio + detail cards */}
          <div className="space-y-6">
            <Reveal delay={0.05}>
              <div className="card p-6 sm:p-7">
                <h3 className="text-lg font-semibold">{about.headline}</h3>
                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                  {siteConfig.bio.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3">
              {about.cards.map((card, i) => (
                <Reveal key={card.title} delay={0.08 * (i + 1)}>
                  <div className="card card-hover h-full p-5">
                    <h4 className="text-[15px] font-semibold">{card.title}</h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{card.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-4">
              <Reveal delay={0.1}>
                <div className="card h-full p-6">
                  <h3 className="flex items-center gap-2 text-[15px] font-semibold">
                    <GraduationCap size={17} className="text-brand-500" />
                    Education
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {education.map((item) => (
                      <li key={item.title}>
                        <p className="text-sm font-medium leading-snug">{item.title}</p>
                        <p className="mt-0.5 text-[13px] text-muted">
                          {item.org} · {item.period}
                        </p>
                        {item.note && <p className="text-[12.5px] text-brand-500 dark:text-brand-300">{item.note}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
