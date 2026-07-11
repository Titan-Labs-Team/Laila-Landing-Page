"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, NAV_LINKS, whatsappLink } from "@/lib/constants";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-wood-dark/30 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[1480px] items-center justify-between px-6 py-4">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-xl font-bold tracking-wide text-wood">
            LAILA <span className="text-orange">BERGAMASCO</span>
          </span>
          <span className="text-xs uppercase tracking-[0.25em] text-wood-dark">
            Pilates · Sky Feet
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-wood/85 transition-colors hover:text-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-orange px-6 py-3 text-base font-semibold text-ink transition-colors hover:bg-orange-light lg:inline-flex"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Agendar aula
        </a>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className="text-wood lg:hidden"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-wood-dark/30 bg-ink px-6 pb-6 lg:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-wood/90 hover:text-orange"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-base font-semibold text-ink"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
