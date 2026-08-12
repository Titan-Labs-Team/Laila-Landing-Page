import { ArrowUp, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ADDRESS, DEFAULT_WHATSAPP_MESSAGE, NAV_LINKS, whatsappLink } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-grain bg-ink pt-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/50 to-transparent" />
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[7rem] font-bold leading-none tracking-tight text-wood/[0.04] sm:block lg:text-[9rem]"
      >
        LAILA BERGAMASCO
      </span>

      <Reveal>
        <div className="container-page grid grid-cols-1 gap-10 pb-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold text-wood">
              LAILA <span className="text-orange">BERGAMASCO</span>
            </p>
            <p className="mt-2 text-base text-wood/70">
              Educação Física · Pilates Solo &amp; Estúdio
            </p>
            <p className="mt-1 text-base text-wood/70">Sky Feet</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-wood/50">
              Navegação
            </p>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-base text-wood/75 transition-colors hover:text-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-wood/50">
              Contato
            </p>
            <div className="mt-4 flex items-start gap-2 text-base text-wood/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
              <span>
                {ADDRESS.line1}
                <br />
                {ADDRESS.line2}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wood/10 text-wood transition-all hover:-translate-y-0.5 hover:bg-orange hover:text-ink"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wood/10 text-wood transition-all hover:-translate-y-0.5 hover:bg-orange hover:text-ink"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="flex items-center justify-center gap-4 border-t border-wood/10 px-6 py-6 text-center text-sm text-wood/50">
        <span>
          © {new Date().getFullYear()} Laila Bergamasco · Sky Feet. Todos os
          direitos reservados.
        </span>
        <a
          href="#"
          aria-label="Voltar ao topo"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-wood/20 text-wood/60 transition-all hover:-translate-y-0.5 hover:border-orange hover:text-orange"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2} />
        </a>
      </div>
    </footer>
  );
}
