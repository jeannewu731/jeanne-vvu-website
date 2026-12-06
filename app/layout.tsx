import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JEANNE VVU — Personal Artist Website",
  description: "The portfolio and practice of contemporary artist Jeanne Vvu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
