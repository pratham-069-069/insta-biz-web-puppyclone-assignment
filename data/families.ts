import { familyPhotos } from "./family-photos";

export { familyPhotos };

export const testimonial = {
  quote:
    "TeddyPups truly made our dream a reality. They supported us at every step of the import journey. Our Maltipoo arrived healthy, cheerful, and absolutely perfect. Having 24/7 support throughout the process gave us complete peace of mind.",
  author: "Sarah M.",
  place: "Dubai, UAE",
};

/** Photos that families captioned themselves; these headline the home page wall. */
export const captionedFamilies = familyPhotos.filter((p) => p.caption);
