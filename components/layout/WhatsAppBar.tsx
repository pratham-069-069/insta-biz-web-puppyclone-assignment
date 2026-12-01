import { site } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/** Sticky contact bar for phones. Page bottoms get matching padding in the layout. */
export function WhatsAppBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-cocoa bg-cream/95 px-3 pt-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex gap-2.5">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa flex-1 !shadow-none"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp us
        </a>
        <a href={site.phoneHref} className="btn btn-ghost !px-5">
          <PhoneIcon className="size-4" /> Call
        </a>
      </div>
    </div>
  );
}
