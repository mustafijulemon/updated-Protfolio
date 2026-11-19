import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  debateEventRoles,
  interDepartmentDebatePhotos,
  invitationalDebatePhotos,
  tvDebatePhotos,
} from "../data/siteConfig";

type DebatePhoto = { image: string; caption: string };

function PhotoGallery({ photos }: { photos: readonly DebatePhoto[] }) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, index) => (
        <Reveal key={photo.image} delay={0.05 * (index % 3)}>
          <article className="card card-hover h-full overflow-hidden">
            <a
              href={photo.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open photo: ${photo.caption}`}
              className="group block overflow-hidden bg-surface-2"
            >
              <img
                src={photo.image}
                alt={photo.caption}
                className="aspect-[1.5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </a>
            <div className="flex items-start justify-between gap-3 p-5">
              <p className="text-[14px] font-medium leading-relaxed">{photo.caption}</p>
              <ExternalLink size={16} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function TvDebate() {
  return (
    <section id="tv-debate" className="section-pad relative">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="On television"
            title="National TV"
            accent="debate."
            subtitle="Moments from national televised debate competitions, including BTV and ATN Bangla."
          />
        </Reveal>

        <PhotoGallery photos={tvDebatePhotos} />

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Event organisation"
              title="Invitational debate"
              accent="competition."
              subtitle="Organised an invitational debate competition, bringing speakers and students together for debate and recognition."
            />
          </Reveal>
          <PhotoGallery photos={invitationalDebatePhotos} />
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Convener · 5th BUBTDC"
              title="Inter-Department"
              accent="Debate Competition."
              subtitle="Organised the 5th BUBTDC Inter-Department Debate Competition as convener with the Debating Club of BUBT."
            />
          </Reveal>
          <PhotoGallery photos={interDepartmentDebatePhotos} />
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Across competitions"
              title="Different events,"
              accent="different roles."
              subtitle="Mentoring, adjudicating, and competing—my role varies from event to event."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {debateEventRoles.map((item, index) => (
              <Reveal key={item.event} delay={0.05 * index}>
                <article className="card card-hover h-full overflow-hidden">
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${item.event} image`}
                    className="group block overflow-hidden bg-surface-2"
                  >
                    <img
                      src={item.image}
                      alt={`${item.event} — ${item.role}`}
                      className="aspect-[1.2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </a>
                  <div className="p-5">
                    <span className="chip !text-[11px]">{item.role}</span>
                    <h3 className="mt-3 text-[16px] font-semibold leading-snug">{item.event}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
