/**
 * Atmospheric photography used across the publication. Every image is CC0
 * (public domain), sourced through Openverse, so no attribution is legally
 * required. It is printed in the colophon anyway, because that is what a
 * publication does.
 */
export type PhotoCredit = {
  file: string;
  caption: string;
  provider: string;
  source: string;
};

export const photoCredits: PhotoCredit[] = [
  {
    file: "/editorial/typecase.jpg",
    caption: "Assorted wood type",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/3305671/free-photo-image-background-letter-texture",
  },
  {
    file: "/editorial/pressbed.jpg",
    caption: "Printing press bed",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/3296480/free-photo-image-printing-press-advertising-block",
  },
  {
    file: "/editorial/stair-mono.jpg",
    caption: "Stone stair",
    provider: "Rawpixel",
    source: "https://www.rawpixel.com/image/5961205/free-public-domain-cc0-photo",
  },
  {
    file: "/editorial/stair-white.jpg",
    caption: "Concrete stair",
    provider: "Rawpixel",
    source: "https://www.rawpixel.com/image/6049570/free-public-domain-cc0-photo",
  },
  {
    file: "/editorial/steps.jpg",
    caption: "Exterior steps",
    provider: "Rawpixel",
    source:
      "https://www.rawpixel.com/image/430585/free-photo-image-stairs-staircase-concrete",
  },
  {
    file: "/editorial/concrete.jpg",
    caption: "ATER Building, Trieste",
    provider: "Wikimedia Commons",
    source: "https://commons.wikimedia.org/w/index.php?curid=23247453",
  },
];
