import { Award, Code2, Crown, GraduationCap, Megaphone, Trophy } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { achievements } from "../data/siteConfig";

const categoryStyles: Record<string, string> = {
  "Competitive Programming": "from-blue-600 via-indigo-700 to-violet-800",
  "Academic Achievement": "from-emerald-500 via-teal-600 to-cyan-800",
  Debate: "from-fuchsia-600 via-violet-700 to-indigo-900",
  Leadership: "from-amber-500 via-orange-600 to-rose-700",
};

function AchievementIcon({ category }: { category: string }) {
  const className = "h-6 w-6";
  if (category === "CSE · Academic") return <GraduationCap className={className} />;
  if (category === "Competitive Programming") return <Code2 className={className} />;
  if (category === "Debate") return <Megaphone className={className} />;
  if (category === "Leadership") return <Crown className={className} />;
  if (category === "Academic Achievement") return <Award className={className} />;
  return <Trophy className={className} />;
}

function PeakChart({ value }: { value: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative h-36 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-5 pt-4 text-white">
      <div className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl" />
      <p className="relative text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100/75">
        BUBT · CSE CGPA
      </p>
      <p className="relative mt-1 text-3xl font-bold tracking-tight">
        {value}
      </p>
      <svg
        viewBox="0 0 320 92"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[68px] w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="peak-chart-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#67e8f9" />
          </linearGradient>
          <linearGradient id="peak-chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 78 C40 76 48 52 88 60 S132 76 166 48 S214 56 246 28 S286 34 320 9 V92 H0 Z"
          fill="url(#peak-chart-fill)"
        />
        <motion.path
          d="M0 78 C40 76 48 52 88 60 S132 76 166 48 S214 56 246 28 S286 34 320 9"
          fill="none"
          stroke="url(#peak-chart-line)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={reducedMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <motion.circle
          cx="320"
          cy="9"
          r="5"
          fill="#a5f3fc"
          initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
          whileInView={reducedMotion ? undefined : { scale: [0, 1.35, 1], opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 1.15 }}
        />
      </svg>
    </div>
  );
}

function AchievementGrid({ items }: { items: typeof achievements }) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((achievement, index) => (
        <Reveal key={achievement.title} delay={0.05 * (index % 3)}>
          <article className="card card-hover h-full overflow-hidden">
            {achievement.category === "CSE · Academic" ? (
              <PeakChart value={achievement.stat ?? ""} />
            ) : (
              <div
                className={`relative flex h-36 items-center justify-between overflow-hidden bg-gradient-to-br ${
                  categoryStyles[achievement.category] ?? "from-brand-600 to-indigo-800"
                } px-5 text-white`}
              >
                <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:18px_18px]" />
                <div className="relative">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                    {achievement.category}
                  </p>
                  {achievement.stat && (
                    <p className="mt-2 text-3xl font-bold tracking-tight">{achievement.stat}</p>
                  )}
                </div>
                <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur">
                  <AchievementIcon category={achievement.category} />
                </span>
                <div className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
              </div>
            )}
            <div className="p-5">
              <span className="chip !text-[11px]">{achievement.category}</span>
              <h3 className="mt-3 text-[16px] font-semibold leading-snug">{achievement.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{achievement.detail}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function Achievements() {
  const cseAchievements = achievements.filter(
    (achievement) =>
      achievement.category === "CSE · Academic" ||
      achievement.category === "Competitive Programming"
  );
  const additionalAchievements = achievements.filter(
    (achievement) => !cseAchievements.includes(achievement)
  );

  return (
    <section id="achievements" className="section-pad relative">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Highlights"
            title="CSE first."
            accent="Then everything else."
            subtitle="Computer science and academic achievements take the spotlight, followed by debate and leadership milestones."
          />
        </Reveal>

        <div id="cse-highlights" className="mt-12 scroll-mt-24">
          <Reveal>
            <SectionHeading
              eyebrow="Computer Science & Engineering"
              title="Technical"
              accent="achievements."
              subtitle="Academic performance and competitive programming results."
            />
          </Reveal>
          <AchievementGrid items={cseAchievements} />
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Beyond CSE"
              title="Additional academic"
              accent="achievements."
              subtitle="Academic distinction, debate, and student leadership."
            />
          </Reveal>
          <AchievementGrid items={additionalAchievements} />
        </div>
      </div>
    </section>
  );
}
