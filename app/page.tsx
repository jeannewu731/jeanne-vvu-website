import { SiteNavigation } from "@/components/site-navigation";

export default function HomePage() {
  return (
    <main className="reference-stage home-stage">
      <section className="reference-canvas home-canvas" aria-label="Jeanne VVU homepage">
        <h1 className="visually-hidden">JEANNE VVU — Contemporary Artist</h1>
        <img className="reference-image" src="/homepage-approved.png" alt="" />
        <SiteNavigation variant="home" />
      </section>
    </main>
  );
}
