export type PaintingImageAsset = {
  sourcePath: string;
  src: string;
};

export type PaintingArtwork = {
  id: string;
  year: number;
  displayYear?: number | null;
  folder: number;
  title: string;
  medium: string | null;
  dimensions: string | null;
  mainImage: PaintingImageAsset;
  detailImages: readonly PaintingImageAsset[];
};

// Inventory built from numbered year folders. `sourcePath` preserves the original file reference; `src` points to the separate optimized WebP.
export const paintingManifest: readonly PaintingArtwork[] = [
  {
    id: "2026-1",
    year: 2026,
    folder: 1,
    title: "Kērostatēs Isorropia",
    medium: null,
    dimensions: null,
    mainImage: { sourcePath: "public/artwork/painting/2026/1/Kērostatēs-isorropia.jpg", src: "/artwork/optimized/painting/2026/1/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2026/1/kerostates-isorropia-detail-01.jpg", src: "/artwork/optimized/painting/2026/1/detail-01.webp" },
      { sourcePath: "public/artwork/painting/2026/1/kerostates-isorropia-detail-02.jpg", src: "/artwork/optimized/painting/2026/1/detail-02.webp" },
      { sourcePath: "public/artwork/painting/2026/1/kerostates-isorropia-detail-03.jpg", src: "/artwork/optimized/painting/2026/1/detail-03.webp" },
      { sourcePath: "public/artwork/painting/2026/1/kerostates-isorropia-detail-04.jpg", src: "/artwork/optimized/painting/2026/1/detail-04.webp" },
    ],
  },
  {
    id: "2026-2",
    year: 2026,
    folder: 2,
    title: "A Fish That Dreamed of Flying, Only to Find Itself in a Birdcage",
    medium: null,
    dimensions: null,
    mainImage: { sourcePath: "public/artwork/painting/2026/2/A Fish That Dreamed of Flying, Only to Find Itself in a Birdcage.jpg", src: "/artwork/optimized/painting/2026/2/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2026/2/A Fish That Dreamed of Flying, Only to Find Itself in a Birdcage details 01.jpg", src: "/artwork/optimized/painting/2026/2/detail-01.webp" },
      { sourcePath: "public/artwork/painting/2026/2/A Fish That Dreamed of Flying, Only to Find Itself in a Birdcage detail 02.jpg", src: "/artwork/optimized/painting/2026/2/detail-02.webp" },
    ],
  },
  {
    id: "2026-3",
    year: 2026,
    folder: 3,
    title: "Carnival of Disorder",
    medium: null,
    dimensions: "120 × 180 cm",
    mainImage: { sourcePath: "public/artwork/painting/2026/3/carnival-of-disorder-120x180cm.jpg", src: "/artwork/optimized/painting/2026/3/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2026/3/carnival-of-disorder-detail-01.jpg", src: "/artwork/optimized/painting/2026/3/detail-01.webp" },
      { sourcePath: "public/artwork/painting/2026/3/carnival-of-disorder-detail-02.jpg", src: "/artwork/optimized/painting/2026/3/detail-02.webp" },
      { sourcePath: "public/artwork/painting/2026/3/carnival-of-disorder-detail-03.jpg.jpg", src: "/artwork/optimized/painting/2026/3/detail-03.webp" },
    ],
  },
  {
    id: "2026-4",
    year: 2026,
    folder: 4,
    title: "Byzantium",
    medium: null,
    dimensions: "42 × 63 cm",
    mainImage: { sourcePath: "public/artwork/painting/2026/4/byzantium-42x63cm.jpg", src: "/artwork/optimized/painting/2026/4/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2026/4/byzantium-detail-01.jpg", src: "/artwork/optimized/painting/2026/4/detail-01.webp" },
      { sourcePath: "public/artwork/painting/2026/4/byzantium-detail-02.jpg", src: "/artwork/optimized/painting/2026/4/detail-02.webp" },
      { sourcePath: "public/artwork/painting/2026/4/byzantium-detail-03.jpg", src: "/artwork/optimized/painting/2026/4/detail-03.webp" },
      { sourcePath: "public/artwork/painting/2026/4/byzantium-detail-04.jpg", src: "/artwork/optimized/painting/2026/4/detail-04.webp" },
    ],
  },
  {
    id: "2026-5",
    year: 2026,
    folder: 5,
    title: "Jellyscape",
    medium: null,
    dimensions: "53 × 91 cm",
    mainImage: { sourcePath: "public/artwork/painting/2026/5/jellyscape-53x91cm.jpg", src: "/artwork/optimized/painting/2026/5/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-1",
    year: 2025,
    folder: 1,
    title: "Moving to the Rhythm I Cling to This City in Its Neon-Drenched Nights",
    medium: null,
    dimensions: "120 × 120 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/1/moving-to-the-rhythm-i-cling-to-this-city-in-its-neon-drenched-nights-120x120cm.jpg", src: "/artwork/optimized/painting/2025/1/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2025/1/moving-to-the-rhythm-i-cling-to-this-city-in-its-neon-drenched-nights-detail-01.jpg", src: "/artwork/optimized/painting/2025/1/detail-01.webp" },
      { sourcePath: "public/artwork/painting/2025/1/moving-to-the-rhythm-i-cling-to-this-city-in-its-neon-drenched-nights-detail-02.jpg", src: "/artwork/optimized/painting/2025/1/detail-02.webp" },
    ],
  },
  {
    id: "2025-2",
    year: 2025,
    folder: 2,
    title: "Where the Sun Moves Through Us",
    medium: null,
    dimensions: "66 × 140 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/2/where-the-sun-moves-through-us-66x140cm.jpg", src: "/artwork/optimized/painting/2025/2/main.webp" },
    detailImages: [
      { sourcePath: "public/artwork/painting/2025/2/where-the-sun-moves-through-us-detail-01.jpg", src: "/artwork/optimized/painting/2025/2/detail-01.webp" },
    ],
  },
  {
    id: "2025-3",
    year: 2025,
    folder: 3,
    title: "Comme un Shuffle de Satin",
    medium: null,
    dimensions: "45 × 60 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/3/comme-un-shuffle-de-satin-45x60cm.jpg", src: "/artwork/optimized/painting/2025/3/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-4",
    year: 2025,
    folder: 4,
    title: "Is the Engine of This Forest",
    medium: null,
    dimensions: "85 × 150 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/4/is-the-engine-of-this-forest-85x150cm.jpg", src: "/artwork/optimized/painting/2025/4/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-6",
    year: 2025,
    folder: 6,
    title: "A Glimpse in the Mirror I Hold a Lily",
    medium: null,
    dimensions: "30 × 80 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/6/a-glimpse-in-the-mirror-i-hold-a-lily-30x80cm.jpg", src: "/artwork/optimized/painting/2025/6/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-7",
    year: 2025,
    folder: 7,
    title: "Embrace",
    medium: null,
    dimensions: "30 × 80 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/7/embrace-30x80cm.jpg", src: "/artwork/optimized/painting/2025/7/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-8",
    year: 2025,
    folder: 8,
    title: "She Stands Under the Streetlight",
    medium: null,
    dimensions: "30 × 80 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/8/she-stands-under-the-streetlight-30x80cm.jpg", src: "/artwork/optimized/painting/2025/8/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-9",
    year: 2025,
    folder: 9,
    title: "Suffocation",
    medium: null,
    dimensions: "46 × 61 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/9/suffocation-46x61cm.jpg", src: "/artwork/optimized/painting/2025/9/main.webp" },
    detailImages: [
    ],
  },
  {
    id: "2025-10",
    year: 2025,
    folder: 10,
    title: "Tango at Night",
    medium: "Oil on canvas",
    dimensions: "70 × 77 cm",
    mainImage: { sourcePath: "public/artwork/painting/2025/10/tango-at-night-70x77cm.jpg", src: "/artwork/optimized/painting/2025/10/main.webp" },
    detailImages: [
    ],
  },
];

// The year directory and numeric folder are the only ordering fields.
export const orderedPaintingManifest = [...paintingManifest].sort(
  (a, b) => b.year - a.year || a.folder - b.folder,
);

// Numbered folders without supported image files are reported, not replaced with invented work.
export const emptyArtworkFolders = [{"year":2025,"folder":5}] as const;
