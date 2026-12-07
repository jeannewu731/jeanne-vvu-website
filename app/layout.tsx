import { MobileNavigation } from "@/components/mobile-navigation";
import type { Metadata } from "next";
import "./globals.css";
import "./mobile.css";

export const metadata: Metadata = {
  title: "JEANNE VVU — Personal Artist Website",
  description: "The portfolio and practice of contemporary artist Jeanne Vvu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MobileNavigation />{children}</body>
    </html>
  );
}
