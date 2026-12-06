"use client";

import { useRef, useState, type TouchEvent } from "react";
import type { PaintingArtwork, PaintingImageAsset } from "@/data/painting-manifest";

type PaintingArtworkViewerProps = {
  work: PaintingArtwork;
  featured?: boolean;
};

export function PaintingArtworkViewer({ work, featured = false }: PaintingArtworkViewerProps) {
  const images: readonly PaintingImageAsset[] = [work.mainImage, ...work.detailImages];
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const activeImage = images[activeIndex];
  const captionYear = work.displayYear === null ? null : work.displayYear ?? work.year;
  const metadata = [work.medium, work.dimensions, captionYear === null ? null : String(captionYear)].filter(Boolean).join(" · ");

  function moveImage(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + images.length) % images.length);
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

  return (
    <figure
      className={`painting-entry ${featured ? "painting-entry--featured" : "painting-entry--stacked"}`}
      aria-labelledby={`${work.id}-title`}
    >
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
          alt={activeIndex === 0 ? work.title : `${work.title}, detail ${activeIndex}`}
          loading={featured && activeIndex === 0 ? "eager" : "lazy"}
          fetchPriority={featured && activeIndex === 0 ? "high" : "auto"}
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
        <h2 className="painting-artwork-title" id={`${work.id}-title`}>{work.title}</h2>
        <p className="painting-artwork-metadata">{metadata}</p>
      </figcaption>
    </figure>
  );
}
