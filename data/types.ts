export type MediaKind = "image" | "video";

export interface Media {
  src: string;
  kind: MediaKind;
  width: number;
  height: number;
  alt: string;
  /** Focal point as [x, y] fractions, used for object-position. */
  focal: [number, number];
  /** Dominant colour, shown while the image loads. */
  color: string;
  /** Poster frame for videos. */
  poster?: string;
}

export type Sex = "boy" | "girl" | "boy-girl";
export type Origin = "local" | "imported";
export type PuppyStatus = "available" | "gone-home";

export interface Puppy {
  slug: string;
  /** Pet name when the puppy has one ("Max"), otherwise empty. */
  name: string;
  /** What we show as the title: the pet name, or the breed. */
  displayName: string;
  breed: string;
  /** Breed slugs used for filtering, e.g. ["maltipoo", "cavapoo"]. */
  breeds: string[];
  sex: Sex;
  age: string;
  origin: Origin;
  koreanTeacup: boolean;
  status: PuppyStatus;
  description: string;
  cover: Media;
  media: Media[];
}

export interface FamilyPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  focal: [number, number];
  color: string;
}

export interface Faq {
  q: string;
  a: string;
}
