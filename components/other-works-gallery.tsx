"use client";

import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import type { OtherWork, OtherWorksSection } from "@/data/other-works";

const categories = [
  { id: "graphite-charcoal", label: "Graphite & Charcoal" },
  { id: "sculpture", label: "Sculpture" },
] as const;

export function OtherWorksCategoryNav() {
  function scrollToCategory(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <nav className="other-works-categories" aria-label="Other works categories">
      {categories.map((category) => (
        <a key={category.id} href={`#${category.id}`} onClick={(event) => scrollToCategory(event, category.id)}>
          {category.label}
        </a>
      ))}
    </nav>
  );
}

function OtherWorkEntry({ work, priority = false }: { work: OtherWork; priority?: boolean }) {
  const images = work.images;
  const [imageIndex, setImageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const activeImage = images[imageIndex];
  const metadata = [work.medium, work.dimensions, work.year == null ? null : String(work.year)].filter(Boolean).join(" · ");

  function moveImage(direction: -1 | 1) {
    setImageIndex((current) => (current + direction + images.length) % images.length);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = images.length > 1 ? event.touches[0]?.clientX ?? null : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || images.length < 2) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 44) moveImage(distance < 0 ? 1 : -1);
    touchStartX.current = null;
  }

  if (!activeImage) return null;

  return (
    <figure className="painting-entry painting-entry--stacked" aria-labelledby={`${work.id}-title`}>
      <div
        className="painting-image-frame"
        role={images.length > 1 ? "group" : undefined}
        aria-roledescription={images.length > 1 ? "carousel" : undefined}
        aria-label={images.length > 1 ? `${work.title} images` : undefined}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          className="painting-work-image"
          src={activeImage.src}
          alt={activeImage.alt}
          loading={priority && imageIndex === 0 ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="painting-gallery-arrow painting-gallery-arrow--previous"
              onClick={() => moveImage(-1)}
              aria-label={`Previous image of ${work.title}`}
            >
              ‹
            </button>
            <button
              type="button"
              className="painting-gallery-arrow painting-gallery-arrow--next"
              onClick={() => moveImage(1)}
              aria-label={`Next image of ${work.title}`}
            >
              ›
            </button>
          </>
        )}
      </div>
      <figcaption className="painting-artwork-caption">
        {work.showCounter && images.length > 1 && (
          <p className="other-works-counter" aria-live="polite">
            {imageIndex + 1} / {images.length}
          </p>
        )}
        <h3 className="painting-artwork-title" id={`${work.id}-title`}>{work.title}</h3>
        {metadata && <p className="painting-artwork-metadata">{metadata}</p>}
      </figcaption>
    </figure>
  );
}

export function OtherWorksGallery({ sections }: { sections: readonly OtherWorksSection[] }) {
  let firstWork = true;

  return (
    <div className="painting-artwork-list other-works-sections">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="other-works-section" aria-labelledby={`${section.id}-title`}>
          <h2 className="other-works-section-title" id={`${section.id}-title`}>{section.title}</h2>
          {section.works.map((work) => {
            const priority = firstWork;
            firstWork = false;
            return <OtherWorkEntry key={work.id} work={work} priority={priority} />;
          })}
        </section>
      ))}
    </div>
  );
}
