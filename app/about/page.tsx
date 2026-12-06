import { SiteNavigation } from "@/components/site-navigation";

export default function AboutPage() {
  return (
    <main className="reference-stage about-stage">
      <section className="reference-canvas about-canvas" aria-label="Artist statement">
        <img className="reference-image" src="/about-approved.png" alt="" />
        <h1 className="visually-hidden">About — Artist Statement</h1>
        <SiteNavigation variant="image-header" />
        <label className="visually-hidden" htmlFor="artist-statement">Artist Statement</label>
        <textarea id="artist-statement" className="artist-statement-editable" aria-label="Artist Statement, editable" />
      </section>
    </main>
  );
}
