"use client";

import { useState } from "react";

export type OtherWorkImage = {
  src: string;
  alt: string;
};

export type OtherWork = {
  id: string;
  title: string;
  mediaType?: string;
  images?: OtherWorkImage[];
  text?: string;
  dimensions?: string;
  materials?: string;
  year?: string | number;
};

type OtherWorksGalleryProps = {
  works: OtherWork[];
};

function OtherWorkEntry({ work }: { work: OtherWork }) {
  const [imageIndex, setImageIndex] = useState(0);
  const images = work.images ?? [];

  function moveImage(direction: -1 | 1) {
    setImageIndex((current) => (current + direction + images.length) % images.length);
  }

  return (
    <article className="other-work-entry">
      {images.length > 0 && (
        <div className="other-work-image-frame">
          <img
            key={images[imageIndex].src}
            className="other-work-image"
            src={images[imageIndex].src}
            alt={images[imageIndex].alt}
          />
          {images.length > 1 && (
            <div className="other-work-image-nav" aria-label={`${work.title} image navigation`}>
              <button type="button" onClick={() => moveImage(-1)} aria-label="Previous image">‹</button>
              <button type="button" onClick={() => moveImage(1)} aria-label="Next image">›</button>
            </div>
          )}
        </div>
      )}
      {work.text && <p className="other-work-text">{work.text}</p>}
      <h2 className="other-work-title">{work.title}</h2>
      {(work.mediaType || work.materials || work.dimensions || work.year) && (
        <p className="other-work-meta">
          {work.mediaType && <span>{work.mediaType}</span>}
          {work.materials && <span>{work.materials}</span>}
          {work.dimensions && <span>{work.dimensions}</span>}
          {work.year && <span>{work.year}</span>}
        </p>
      )}
    </article>
  );
}

export function OtherWorksGallery({ works }: OtherWorksGalleryProps) {
  return (
    <section className="other-works-list" aria-label="Other works">
      {works.map((work) => <OtherWorkEntry key={work.id} work={work} />)}
    </section>
  );
}
