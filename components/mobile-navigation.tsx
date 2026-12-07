"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const items = [
  { label: "I. PAINTING", href: "/painting" },
  { label: "II. ABOUT", href: "/about" },
  { label: "III. OTHER WORKS", href: "/other-works" },
  { label: "IV. CONTACT", href: "/contact" },
];

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="mobile-site-navigation">
      <div className="mobile-site-navigation-bar">
        <Link
          className="mobile-site-navigation-brand"
          href="/"
          onClick={() => setOpen(false)}
        >
          JEANNE VVU
        </Link>

        <button
          className="mobile-site-navigation-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-site-navigation-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "CLOSE ×" : "MENU ☰"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-site-navigation-links"
          className="mobile-site-navigation-links"
          aria-label="Mobile navigation"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
