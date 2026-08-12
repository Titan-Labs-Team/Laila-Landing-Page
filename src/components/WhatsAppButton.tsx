"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
        marginRight: "env(safe-area-inset-right)",
      }}
    >
      <span className="mr-3 hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-ink px-0 py-2.5 text-sm font-semibold text-wood opacity-0 shadow-lg shadow-ink/20 transition-all duration-300 ease-out group-hover:max-w-xs group-hover:px-4 group-hover:opacity-100 sm:inline-block">
        Fale comigo no WhatsApp
      </span>
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-orange text-wood shadow-lg shadow-ink/30 transition-transform hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]">
        <motion.span
          className="absolute inset-0 -z-10 rounded-full bg-orange/60"
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />
      </span>
    </a>
  );
}
