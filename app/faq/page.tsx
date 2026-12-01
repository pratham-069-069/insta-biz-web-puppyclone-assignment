import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { whatsappHref } from "@/lib/whatsapp";
import { FaqBoard } from "@/components/faq/FaqBoard";
import { FooterWave } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Questions & answers",
  description:
    "Answers about TeddyPups puppies: health checks and vaccinations, meeting local puppies, imported teacup breeds and delivery.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "Questions & answers | TeddyPups U.A.E.", url: "/faq" },
};

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <div className="bg-[linear-gradient(#a65a30,#7a4022_50%,#4d2b19)] text-milk">
        <div className="container-tp pt-12 pb-20 md:pt-20">
          <h1 className="font-plush text-6xl font-black md:text-8xl">Questions &amp; answers</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-milk/85">
            Can&apos;t find what you&apos;re looking for? Message us on WhatsApp — our team is available 24/7.
          </p>
          <div className="mt-12">
            <FaqBoard faqs={faqs} whatsappHref={whatsappHref} />
          </div>
        </div>
      </div>
      <FooterWave from="#4d2b19" />
    </>
  );
}
