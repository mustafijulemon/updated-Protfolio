import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { pressCoverage } from "../data/siteConfig";

export default function PressCoverage() {
  return (
    <section id="press" className="section-pad relative">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Media"
            title="Newspaper"
            accent="coverage."
            subtitle="Selected newspaper features on my debate and public-affairs work."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pressCoverage.map((item, index) => (
            <Reveal key={item.publisher} delay={0.05 * index}>
              <article className="card card-hover h-full overflow-hidden">
                <a
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${item.publisher} newspaper clipping in a new tab`}
                  className="group block overflow-hidden bg-white"
                >
                  <img
                    src={item.image}
                    alt={`${item.publisher} newspaper clipping`}
                    className="aspect-[1.6] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </a>
                <div className="flex items-center justify-between gap-3 p-5">
                  <h3 className="text-[16px] font-semibold">{item.publisher}</h3>
                  <ExternalLink size={16} className="shrink-0 text-muted" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
