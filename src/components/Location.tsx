import { MapPin, Navigation } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ADDRESS, DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

export function Location() {
  const encodedQuery = encodeURIComponent(ADDRESS.mapsQuery);
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  return (
    <section id="localizacao" className="relative overflow-hidden bg-grain bg-ink py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-orange/15 blur-[110px]"
      />
      <div className="container-page relative grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <Reveal direction="left">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange">
            Localização
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance text-wood sm:text-5xl">
            Aulas na Sky Feet
          </h2>

          <div className="mt-8 flex gap-4 rounded-2xl border border-wood/10 bg-ink-soft/60 p-5 transition-colors hover:border-orange/30">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange">
              <MapPin className="h-6 w-6" strokeWidth={2} />
            </span>
            <div>
              <p className="text-lg font-semibold text-wood">{ADDRESS.studio}</p>
              <p className="mt-1 text-base leading-relaxed text-wood/75">
                {ADDRESS.line1}
                <br />
                {ADDRESS.line2}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-orange-light hover:shadow-lg hover:shadow-orange/20 active:translate-y-0"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-wood/30 px-7 py-3.5 text-base font-semibold text-wood transition-all hover:-translate-y-0.5 hover:border-orange hover:text-orange-light active:translate-y-0"
            >
              <Navigation className="h-4 w-4 text-orange" />
              Como chegar
            </a>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-wood/15 shadow-xl shadow-black/30 transition-transform duration-500 hover:scale-[1.01]">
            <iframe
              title="Localização da Sky Feet"
              src={mapsEmbedSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
