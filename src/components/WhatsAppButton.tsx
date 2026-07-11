import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-orange text-wood shadow-lg shadow-ink/30 transition-transform hover:scale-105 hover:bg-orange-dark sm:h-[4.5rem] sm:w-[4.5rem]"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-orange/60 opacity-75 group-hover:opacity-0" />
      <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />
    </a>
  );
}
