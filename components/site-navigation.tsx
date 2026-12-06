import Link from "next/link";

const items = [
  { roman: "I.", label: "PAINTING", href: "/painting" },
  { roman: "II.", label: "ABOUT", href: "/about" },
  { roman: "III.", label: "CONTACT", href: "/contact" },
];

type SiteNavigationProps = { variant: "home" | "image-header" };

export function SiteNavigation({ variant }: SiteNavigationProps) {
  return (
    <>
      <Link className={`global-brand global-brand--${variant}`} href="/" aria-label="JEANNE VVU — Home">
        <span className="visually-hidden">JEANNE VVU</span>
      </Link>
      <nav className={`global-navigation global-navigation--${variant}`} aria-label="Main navigation">
        {items.map((item) => (
          <Link
            className="global-navigation-link"
            href={item.href}
            aria-label={`${item.roman} ${item.label}`}
            key={item.href}
          >
            <span className="visually-hidden">{item.roman} {item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
