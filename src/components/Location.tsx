import { MapPin, Navigation } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ADDRESS, DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";

export function Location() {
  const encodedQuery = encodeURIComponent(ADDRESS.mapsQuery);
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  return (
    <section id="localizacao" className="bg-wood py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Localização
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-ink sm:text-5xl">
            Aulas na Sky Feet
          </h2>

          <div className="mt-8 flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-orange">
              <MapPin className="h-6 w-6" strokeWidth={2} />
            </span>
            <div>
              <p className="text-lg font-semibold text-ink">{ADDRESS.studio}</p>
              <p className="mt-1 text-base leading-relaxed text-ink/75">
                {ADDRESS.line1}
                <br />
                {ADDRESS.line2}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-wood transition-colors hover:bg-ink-soft"
            >
              <Navigation className="h-4 w-4 text-orange" />
              Como chegar
            </a>
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-orange hover:text-orange-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-wood-dark/50 shadow-lg shadow-ink/10">
          <iframe
            title="Localização da Sky Feet"
            src={mapsEmbedSrc}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
