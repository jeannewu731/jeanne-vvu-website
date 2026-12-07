import { PaintingArtworkViewer } from "@/components/painting-artwork";
import { SiteNavigation } from "@/components/site-navigation";
import { orderedPaintingManifest } from "@/data/painting-manifest";

const [featuredArtwork, ...remainingArtworks] = orderedPaintingManifest;

export default function PaintingPage() {
  return (
    <main className="painting-portfolio-page">
      <section className="reference-canvas painting-canvas painting-portfolio-hero" aria-label="Painting portfolio">
        <img className="reference-image" src="/backgrounds/painting-page-clean.png" alt="" />
        <div className="painting-hero-content-cover" aria-hidden="true" />

        <h1 className="visually-hidden">Painting</h1>
        <SiteNavigation variant="image-header" />
        <PaintingArtworkViewer work={featuredArtwork} featured />
      </section>
      <section className="painting-artwork-list" aria-label="All paintings">
        {remainingArtworks.map((work) => (
          <PaintingArtworkViewer key={work.id} work={work} />
        ))}
      </section>
    </main>
  );
}
