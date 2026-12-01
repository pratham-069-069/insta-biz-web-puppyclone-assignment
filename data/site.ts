export const site = {
  name: "TeddyPups U.A.E.",
  shortName: "TeddyPups",
  tagline: "every puppy is family",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://puppy.instabizweb.com",
  description:
    "Teddy bear and teacup puppies in Dubai. Meet local puppies in our Downtown Dubai showroom or bring home a rare breed imported from trusted breeders.",
  about:
    "TeddyPups U.A.E. is a Dubai-based brand specializing in miniature puppies, offering premium services and worldwide shipping.",
  phoneDisplay: "+971 50 000 0000",
  phoneHref: "tel:+971500000000",
  email: "info@instabizweb.com",
  emailHref: "mailto:info@instabizweb.com",
  address: "Downtown Dubai, United Arab Emirates",
  mapsHref: "https://www.instabizweb.com/",
  whatsappNumber: "919898124987",
  whatsappText: "Hi Insta Biz Web, I'd like to discuss a project.",
  social: [
    { label: "Instagram", href: "https://www.instabizweb.com/" },
    { label: "TikTok", href: "https://www.instabizweb.com/" },
    { label: "Facebook", href: "https://www.instabizweb.com/" },
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/puppies", label: "Puppies" },
  { href: "/happy-families", label: "Happy families" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Visit & contact" },
] as const;

export const footerNav = [
  { href: "/puppies", label: "Available puppies" },
  { href: "/gone-home", label: "Gone home" },
  { href: "/happy-families", label: "Happy families" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/how-it-works#delivery", label: "Delivery & collection" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Visit & contact" },
] as const;

export const breedOptions = [
  { slug: "maltipoo", label: "Maltipoo" },
  { slug: "pomeranian", label: "Pomeranian" },
  { slug: "poodle", label: "Poodle" },
  { slug: "cavapoo", label: "Cavapoo" },
  { slug: "shih-tzu", label: "Shih Tzu" },
] as const;

/** The four showroom photos of the apricot teddy bear puppy. */
export const showroom = [
  {
    src: "/media/FHyoHcIosLZE/60f6e7e00a/27b888_323008bb0f6a41d4bde2a0da7206cd98f000.jpg",
    alt: "A tiny apricot teddy bear puppy held up in the TeddyPups showroom",
  },
  {
    src: "/media/Vi-kzyvemRl4/e740ed8a24/27b888_323008bb0f6a41d4bde2a0da7206cd98f001.jpg",
    alt: "The apricot teddy bear puppy from our showroom, close up",
  },
  {
    src: "/media/g_e4ebbc7fyG/8276289ae7/27b888_323008bb0f6a41d4bde2a0da7206cd98f002.jpg",
    alt: "The apricot teddy bear puppy from our showroom, looking up",
  },
  {
    src: "/media/skvodl2NZiKq/cefab5eee9/27b888_323008bb0f6a41d4bde2a0da7206cd98f003.jpg",
    alt: "The apricot teddy bear puppy from our showroom, held up to say hello",
  },
] as const;
