import { Hero } from "@/components/home/Hero";
import { MeetHallway } from "@/components/home/MeetHallway";
import { Paths } from "@/components/home/Paths";
import { ChatJourney } from "@/components/home/ChatJourney";
import { Passport } from "@/components/home/Passport";
import { Dusk } from "@/components/home/Dusk";
import { Night } from "@/components/home/Night";
import { HomeScene } from "@/components/home/HomeScene";
import { Mascot } from "@/components/motion/Mascot";

/**
 * The home page is one continuous day-to-night sky told in eight scenes.
 * Each scene is a <section class="tp-scene" data-scene="..."> so phase 2 can
 * attach Lenis smooth scrolling, pin the hallway and walk the mascot between
 * the [data-pup-stop] waypoints without restructuring the markup.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <MeetHallway />
      <Paths />
      <ChatJourney />
      <Passport />
      <Dusk />
      <Night />
      <HomeScene />
      <Mascot />
    </>
  );
}
