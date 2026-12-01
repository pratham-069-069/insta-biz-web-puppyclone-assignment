import type { Metadata } from "next";
import { familyPhotos, testimonial } from "@/data/families";
import { whatsappHref } from "@/lib/whatsapp";
import { FamilyWall } from "@/components/families/FamilyWall";
import { Button } from "@/components/ui/Button";
import { FooterWave } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";

export const metadata: Metadata = {
  title: "Happy families",
  description: "Real photos shared by TeddyPups families after welcoming their new puppy home.",
  alternates: { canonical: "/happy-families" },
  openGraph: { title: "Happy families | TeddyPups U.A.E.", url: "/happy-families" },
};

export default function HappyFamiliesPage() {
  return (
    <>
      <div className="bg-[linear-gradient(#a65a30,#6e3a1f_30%,#4d2b19)] text-milk">
        <section className="container-tp pt-12 pb-14 md:pt-20" aria-labelledby="families-title">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-hand text-lg text-honey">our wall of happy endings</p>
              <h1 id="families-title" className="mt-2 font-plush text-6xl font-black md:text-8xl">
                Happy families
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-milk/85">
                Nothing makes us happier than seeing our puppies in loving homes! Here are some beautiful moments shared
                by our amazing clients after welcoming their furry friends.
              </p>
              <p className="mt-6 inline-block rounded-full border-2 border-milk/40 px-4 py-1.5 font-hand">
                {familyPhotos.length} moments and counting
              </p>
            </div>
            <figure className="relative rotate-1 rounded-[1.5rem] border-[3px] border-cocoa bg-milk p-6 text-cocoa shadow-[6px_8px_0_0_rgb(42_23_14/0.4)] lg:col-span-5">
              <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 font-hand text-rust">
                {testimonial.author}, {testimonial.place}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="container-tp pb-20" aria-label="Family photos">
          <div className="rounded-xl border-t-[10px] border-[#3d2214] bg-[repeating-linear-gradient(180deg,#7b4022_0_38px,#6f391e_38px_40px)] p-4 pt-8 md:p-8 md:pt-10">
            <FamilyWall photos={familyPhotos} />
          </div>
          <div className="mt-14 flex flex-col items-center gap-6 text-center">
            <Teddy pose="sit" className="w-32" label="Teddy, admiring the wall" />
            <p className="font-plush text-3xl font-black md:text-4xl">every one of them was a Teddy Pup once</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href="/puppies">Meet the available puppies</Button>
              <Button href={whatsappHref} variant="wa">
                Enquire on WhatsApp
              </Button>
            </div>
          </div>
        </section>
      </div>
      <FooterWave from="#4d2b19" />
    </>
  );
}
