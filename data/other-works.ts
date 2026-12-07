export type OtherWorkImage = {
  src: string;
  alt: string;
};

export type OtherWork = {
  id: string;
  title: string;
  medium?: string;
  dimensions?: string;
  year?: string | number;
  images: readonly OtherWorkImage[];
  showCounter?: boolean;
};

export type OtherWorksSection = {
  id: string;
  title: string;
  works: readonly OtherWork[];
};

const root = "/artwork/other-works";

function artworkSrc(path: string) {
return `${root}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export const otherWorksSections: readonly OtherWorksSection[] = [
  {
    id: "graphite-charcoal",
    title: "Graphite & Charcoal",
    works: [
      {
        id: "marilyn-never-smokes-alone",
        title: "Marilyn Never Smokes Alone",
        medium: "Mixed media on paper (graphite, charcoal, ink)",
        dimensions: "42 × 29.7 cm each",
        year: 2025,
        showCounter: true,
        images: [1, 2, 3].map((number) => ({
          src: artworkSrc(`Graphite and charcoal/marilyn-never-smokes-alone--42x29.7cm.jpg/${number}.jpg`),
          alt: number === 1 ? "Marilyn Never Smokes Alone" : `Marilyn Never Smokes Alone, image ${number}`,
        })),
      },
      {
        id: "the-cellist",
        title: "The Cellist",
        medium: "Graphite and charcoal on paper",
        dimensions: "30 × 40 cm",
        year: 2026,
        images: [
          {
            src: artworkSrc("Graphite and charcoal/the-cellist-30x40cm.jpg"),
            alt: "The Cellist",
          },
        ],
      },
    ],
  },
  {
    id: "sculpture",
    title: "Sculpture",
    works: [
      {
        id: "choreography-for-shadows",
        title: "Choreography for Shadows",
        medium: "Archival pigment print",
        year: 2025,
        images: [1, 2, 3, 4].map((number) => ({
          src: artworkSrc(`Sculpture/Choreography-for-Shadows-Archival-Pigment-Print-2025 ${String(number).padStart(2, "0")}.jpg`),
          alt: number === 1 ? "Choreography for Shadows" : `Choreography for Shadows, image ${number}`,
        })),
      },
      {
        id: "untitled-reassembled-light",
        title: "Untitled (Reassembled Light)",
        medium: "Photography, shattered glass, mixed materials",
        dimensions: "40 × 40 cm",
        year: 2025,
        images: [
          {
            src: artworkSrc("Sculpture/Untitled-Reassembled-Light-40x40cm-Photography-Shattered-Glass-Mixed-Materials-2025.jpg"),
            alt: "Untitled (Reassembled Light)",
          },
        ],
      },
    ],
  },
];
