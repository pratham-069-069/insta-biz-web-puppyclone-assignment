import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces, Shantell_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppBar } from "@/components/layout/WhatsAppBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageCurtain } from "@/components/motion/PageCurtain";
import { PawCursor } from "@/components/motion/PawCursor";
import { site } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const shantell = Shantell_Sans({
  subsets: ["latin"],
  variable: "--font-shantell",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Premium teacup puppies in Dubai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AE",
    images: [{ url: "/brand/logo.png", width: 512, height: 512, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fffdf8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable} ${shantell.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only-focusable fixed top-3 left-3 z-[60] rounded-full border-2 border-cocoa bg-milk px-4 py-2 font-semibold"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main" className="pt-16 md:pt-20">
            {children}
          </main>
          <Footer />
          <WhatsAppBar />
          <PageCurtain />
          <PawCursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
