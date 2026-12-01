import { availablePuppies } from "@/lib/puppies";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { HallwayTrack } from "./HallwayTrack";

/**
 * "Meet the pups": a hallway of arched wooden doors, one per available puppy.
 * On md+ the section pins and vertical scroll slides the hallway sideways;
 * each door swings open as it reaches the middle of the screen.
 */
export function MeetHallway() {
  return (
    <section data-scene="meet" className="tp-scene tp-scene--meet" aria-labelledby="meet-title">
      <HallwayTrack
        puppies={availablePuppies}
        heading={
          <div className="container-tp flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <h2 id="meet-title" className="font-plush text-5xl font-black md:text-7xl">
                Meet the pups
              </h2>
              <p className="mt-3 text-lg text-cocoa-soft">Real puppies, real photos, looking for their families right now.</p>
            </Reveal>
            <Button href="/puppies" className="self-start md:self-auto">
              See all available puppies
            </Button>
          </div>
        }
      />
    </section>
  );
}
