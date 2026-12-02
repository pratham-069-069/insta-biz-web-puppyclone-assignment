import { faqs } from "@/data/faqs";
import { Button } from "@/components/ui/Button";
import { Sparkles } from "@/components/ui/Decor";
import { SparkleIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import { Reveal } from "@/components/motion/Reveal";

/** "Questions, answered": the first three FAQs under a starry sky. */
export function Night() {
  return (
    <section data-scene="night" className="tp-scene tp-scene--night overflow-hidden py-20 md:py-28" aria-labelledby="night-title">
      <Sparkles />
      <div className="container-tp relative grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="night-title" className="font-plush text-5xl font-black md:text-7xl">
            Questions, answered
          </h2>
          <Button href="/faq" variant="ghost" className="mt-8">
            Read all questions
          </Button>
          <div data-pup-stop data-say="hmm?" data-pose="sit" className="mt-8 hidden w-32 md:block">
            <span data-keep className="tp-float mb-1 ml-14 block font-plush text-4xl font-black text-honey" aria-hidden="true">?</span>
            <Teddy pose="sit" />
          </div>
        </div>
        <dl className="space-y-10 md:col-span-7">
          {faqs.slice(0, 3).map((f, i) => (
            <Reveal key={f.q} delay={i * 0.12} className="flex gap-4">
              <SparkleIcon className="tp-twinkle mt-1.5 size-5 shrink-0 text-honey" />
              <div>
                <dt className="font-plush text-2xl font-black md:text-3xl">{f.q}</dt>
                <dd className="mt-3 max-w-xl leading-relaxed text-milk/80">{f.a}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
