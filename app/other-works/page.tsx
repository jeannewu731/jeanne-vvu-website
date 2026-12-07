import { OtherWorksCategoryNav, OtherWorksGallery } from "@/components/other-works-gallery";
import { SiteNavigation } from "@/components/site-navigation";
import { otherWorksSections } from "@/data/other-works";

export default function OtherWorksPage() {
  return (
    <main className="painting-portfolio-page other-works-page">
      <header className="other-works-top">
        <SiteNavigation variant="image-header" />
        <h1 className="other-works-title">Other Works</h1>
        <div className="other-works-divider" aria-hidden="true">✦</div>
        <OtherWorksCategoryNav />
      </header>
      <OtherWorksGallery sections={otherWorksSections} />
    </main>
  );
}
