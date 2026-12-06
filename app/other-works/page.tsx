import { OtherWorksGallery, type OtherWork } from "@/components/other-works-gallery";
import { SiteNavigation } from "@/components/site-navigation";

// Add each work's media and optional details here. Image arrays begin with the main image.
const otherWorks: OtherWork[] = [];

export default function OtherWorksPage() {
  return (
    <main className="reference-stage painting-stage other-works-stage">
      <section className="reference-canvas painting-canvas other-works-hero" aria-label="Other works portfolio">
        <img className="reference-image" src="/backgrounds/painting-page.png" alt="" />
        <SiteNavigation variant="image-header" />
        <div className="other-works-title-mask" aria-hidden="true" />
        <div className="other-works-content-mask" aria-hidden="true" />
        <h1 className="other-works-title">Other Works</h1>
        <div className="other-works-divider" aria-hidden="true">✦</div>
      </section>
      <OtherWorksGallery works={otherWorks} />
    </main>
  );
}
