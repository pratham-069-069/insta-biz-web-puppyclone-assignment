import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ChatSteps } from "./ChatSteps";

/**
 * "Your puppy journey": three steps beside a WhatsApp-style phone. On desktop
 * the phone stays pinned while the steps scroll past, and the conversation
 * plays out message by message as each step becomes active.
 */
export function ChatJourney() {
  return (
    <section data-scene="chat" className="tp-scene tp-scene--chat py-20 md:py-28" aria-labelledby="journey-title">
      <div className="container-tp">
        <Reveal>
          <h2 id="journey-title" className="max-w-lg font-plush text-5xl font-black md:text-7xl">
            Your puppy journey
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-cocoa-soft">
            A premium, step-by-step concierge experience. We make adoption simple, secure, and purely joyful.
          </p>
        </Reveal>
        <ChatSteps />
        <Button href="/how-it-works" variant="ghost" className="mt-6">
          How it works
        </Button>
      </div>
    </section>
  );
}
