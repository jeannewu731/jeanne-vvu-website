import Link from "next/link";

const items = [
  { roman: "I.", label: "PAINTING", href: "/painting" },
  { roman: "II.", label: "ABOUT", href: "/about" },
  { roman: "III.", label: "OTHER WORKS", href: "/other-works" },
  { roman: "IV.", label: "CONTACT", href: "/contact" },
];

type SiteNavigationProps = { variant: "home" | "image-header" | "editorial" };

function NavigationItems({ home = false }: { home?: boolean }) {
  return (
    <>
      {items.map((item) => (
        <Link
          className="global-navigation-link"
          href={item.href}
          aria-label={`${item.roman} ${item.label}`}
          key={item.href}
        >
          {home ? (
            <>
              <span className="visually-hidden">{item.roman}</span>
              <span className="navigation-label">{item.label}</span>
            </>
          ) : (
            <>
              <span className="navigation-roman">{item.roman}</span>
              <span className="navigation-label">{item.label}</span>
            </>
          )}
        </Link>
      ))}
    </>
  );
}

export function SiteNavigation({ variant }: SiteNavigationProps) {
  if (variant === "image-header") {
    return (
      <header className="site-header">
        <Link className="site-header-brand" href="/" aria-label="JEANNE VVU — Home">
          JEANNE VVU
        </Link>
        <nav className="site-header-navigation" aria-label="Main navigation">
          <NavigationItems />
        </nav>
        <span className="site-header-divider" aria-hidden="true" />
      </header>
    );
  }

  return (
    <>
      <Link className={`global-brand global-brand--${variant}`} href="/" aria-label="JEANNE VVU — Home">
        {variant === "editorial" ? "JEANNE VVU" : <span className="visually-hidden">JEANNE VVU</span>}
      </Link>
      <nav className={`global-navigation global-navigation--${variant}`} aria-label="Main navigation">
        <NavigationItems home={variant === "home"} />
      </nav>
    </>
  );
}
