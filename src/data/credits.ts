/**
 * Atmospheric photography and engraving used across the publication. Every
 * image is CC0 (public domain), sourced through Openverse, so no attribution
 * is legally required. It is printed in the colophon anyway, because that is
 * what a publication does.
 */
export type PhotoCredit = {
  file: string;
  caption: string;
  provider: string;
  source: string;
};

export const photoCredits: PhotoCredit[] = [
  {
    file: "/editorial/marble.jpg",
    caption: "Marble head",
    provider: "StockSnap",
    source: "https://stocksnap.io/photo/marble-statue-XCJOGUFV82",
  },
  {
    file: "/editorial/canova.jpg",
    caption: "Marble sculpture, the Louvre",
    provider: "StockSnap",
    source: "https://stocksnap.io/photo/marble-statue-2GPG4GIYD8",
  },
  {
    file: "/editorial/colonnade.jpg",
    caption: "Fluted classical columns",
    provider: "StockSnap",
    source: "https://stocksnap.io/photo/architecture-column-01VGNXPYYL",
  },
  {
    file: "/editorial/louvre.jpg",
    caption: "South facade, Richelieu Wing, the Louvre, Paris",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/3299482/free-photo-image-louvre-museum-palace-apartment-building",
  },
  {
    file: "/editorial/duomo.jpg",
    caption: "Florence Cathedral and bell tower, Fratelli Alinari, c. 1860",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/18946765/florence-cathedral-with-bell-tower-ca-1860-1870-fratelli-alinari",
  },
  {
    file: "/editorial/forum-engraving.jpg",
    caption: "View of the Roman Forum, Hieronymus Cock, c. 1550",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/9993102/view-the-forum-probably-1550-hieronymus-cock",
  },
];
