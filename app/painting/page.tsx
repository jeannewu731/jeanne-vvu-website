import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";

export default function PaintingPage() {
  return (
    <main className="reference-stage painting-stage">
      <section className="reference-canvas painting-canvas" aria-label="Painting portfolio">
        <img className="reference-image" src="/painting-approved.png" alt="" />
        <h1 className="visually-hidden">Painting</h1>
        <SiteNavigation variant="image-header" />
        <article className="painting-artwork">
          <img src="/artwork/tango-at-night.png" alt="Tango at Night, oil on canvas, 70 × 77 cm, 2026" />
          <h2 className="visually-hidden">Tango at Night</h2>
        </article>
        <Link className="painting-hit painting-hit--previous" href="/painting" aria-label="Previous painting" />
        <Link className="painting-hit painting-hit--next" href="/painting" aria-label="Next painting" />
      </section>
    </main>
  );
}
