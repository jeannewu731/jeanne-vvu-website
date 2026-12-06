import { SiteNavigation } from "@/components/site-navigation";

export default function AboutPage() {
  return (
    <main className="reference-stage about-stage">
      <section className="reference-canvas about-canvas" aria-label="Artist statement">
        <img className="reference-image" src="/backgrounds/about-page.png" alt="" />
        <h1 className="visually-hidden">About — Artist Statement</h1>
        <SiteNavigation variant="image-header" />
        <section className="artist-statement-book-text" aria-label="Artist Statement" tabIndex={0}>
          <div className="artist-statement-book-page artist-statement-book-page--left">
            <p><span className="artist-statement-dropcap">M</span>y practice explores the relationships between movement, form and space through painting. I am interested in how lines, colours and shapes interact, creating rhythms, tensions and shifting relationships within an image. For me, a line is never entirely still. It carries direction, speed and traces of movement, sometimes recalling the gestures of a body or the rhythm of music. Although painting is a static form, I seek to create images that hold a sense of movement, as if something continues to unfold within them.</p>
            <p>My current research focuses on dynamic balance: how different and sometimes opposing qualities can coexist within a painting while retaining their individual character.</p>
          </div>
          <div className="artist-statement-book-page artist-statement-book-page--right">
            <p className="artist-statement-continuation">I explore relationships between stillness and movement, order and spontaneity, fragmentation and wholeness, flatness and depth, heaviness and lightness. Rather than seeking perfect harmony, I am interested in how these elements interact, resist and support one another, forming a shifting sense of balance. This process also involves an ongoing negotiation between structure and intuition, control and release.</p>
            <p>Colour, material and texture are central to my practice. I am drawn to richness and visual vitality, but I want my paintings to reveal themselves gradually rather than rely solely on their immediate impact. I hope to create works that invite viewers to look again, discover unexpected relationships and experience the image differently over time.</p>
          </div>
        </section>
      </section>
    </main>
  );
}
