import { SiteNavigation } from "@/components/site-navigation";

export default function ContactPage() {
  return (
    <main className="reference-stage contact-stage">
      <section className="reference-canvas contact-canvas" aria-label="Contact Jeanne VVU">
        <img className="reference-image" src="/backgrounds/contact-page.png" alt="" />
        <h1 className="visually-hidden">Contact</h1>
        <SiteNavigation variant="image-header" />
        <a className="contact-hotspot contact-hotspot--email" href="mailto:jeannewu731@gmail.com" aria-label="Email jeannewu731@gmail.com" />
        <a className="contact-hotspot contact-hotspot--instagram" href="https://www.instagram.com/vvu.jeanne/" target="_blank" rel="noreferrer" aria-label="Instagram @vvu.jeanne" />
      </section>
    </main>
  );
}
