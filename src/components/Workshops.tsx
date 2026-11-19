import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { publicSpeakingWorkshopPhotos, workshopPhotos } from "../data/siteConfig";

type WorkshopPhoto = { image: string; caption: string };

function PhotoGallery({ photos }: { photos: readonly WorkshopPhoto[] }) {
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

export default function Workshops() {
  return (
    <section id="workshops" className="section-pad relative">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Learning & speaking"
            title="Workshops &"
            accent="sessions."
            subtitle="Selected moments from student workshops, training sessions, and learning events."
          />
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <SectionHeading
              eyebrow="Workshop highlight"
              title="Public speaking"
              accent="workshop."
              subtitle="Conducted a public speaking workshop for student participants."
            />
          </Reveal>
          <PhotoGallery photos={publicSpeakingWorkshopPhotos} />
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <SectionHeading
              eyebrow="More moments"
              title="Workshops &"
              accent="sessions."
            />
          </Reveal>
          <PhotoGallery photos={workshopPhotos} />
        </div>
      </div>
    </section>
  );
}
