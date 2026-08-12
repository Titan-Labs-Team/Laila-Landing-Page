import Image from "next/image";
import { ImagePlus, Sparkles } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Reveal } from "@/components/motion/Reveal";

type Tile =
  | {
      type: "photo";
      objectPosition: string;
      tint: "none" | "ink" | "orange";
      span: string;
    }
  | { type: "soon"; span: string }
  | { type: "instagram"; span: string };

const TILES: Tile[] = [
  { type: "photo", objectPosition: "68% 15%", tint: "none", span: "col-span-2 row-span-2" },
  { type: "photo", objectPosition: "30% 45%", tint: "orange", span: "row-span-2" },
  { type: "instagram", span: "" },
  { type: "photo", objectPosition: "80% 60%", tint: "none", span: "" },
  { type: "photo", objectPosition: "50% 20%", tint: "ink", span: "col-span-2" },
  { type: "soon", span: "" },
];

function PhotoTile({
  objectPosition,
  tint,
}: {
  objectPosition: string;
  tint: "none" | "ink" | "orange";
}) {
  return (
    <div className="group relative h-full w-full overflow-hidden">
      <Image
        src="/images/hero.jpeg"
        alt="Laila Bergamasco durante aula de pilates na Sky Feet"
        fill
        className={`object-cover transition-transform duration-500 ease-out group-hover:scale-110 ${
          tint === "orange" ? "grayscale-[55%] contrast-110" : ""
        } ${tint === "ink" ? "grayscale" : ""}`}
        style={{ objectPosition }}
      />
      {tint === "orange" && (
        <div className="absolute inset-0 bg-orange/30 mix-blend-multiply" />
      )}
      {tint === "ink" && (
        <div className="absolute inset-0 bg-ink/50 mix-blend-multiply" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

function SoonTile() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink-soft to-ink p-4">
      <ImagePlus className="h-6 w-6 text-wood/25" strokeWidth={1.5} />
      <span className="text-xs font-medium uppercase tracking-widest text-wood/35">
        Em breve
      </span>
    </div>
  );
}

function InstagramTile() {
  return (
    <a
      href="https://instagram.com"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-orange/25 via-ink-soft to-ink p-4 text-center transition-colors hover:from-orange/35"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-orange/50 text-orange transition-transform duration-300 group-hover:scale-110">
        <InstagramIcon className="h-4 w-4" />
      </span>
      <span className="text-xs font-semibold uppercase tracking-widest text-wood/70">
        Ver no Instagram
      </span>
    </a>
  );
}

export function Gallery() {
  return (
    <section id="galeria" className="bg-grain bg-ink py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange">
              Galeria
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance text-wood sm:text-5xl">
              Registros das aulas e turmas
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-wood/75">
              Um pouco do dia a dia das aulas na Sky Feet.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-2 text-sm font-semibold text-orange-light">
            <Sparkles className="h-4 w-4" strokeWidth={2} />
            Novas fotos em breve
          </span>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 [grid-auto-flow:dense] [grid-auto-rows:150px] sm:grid-cols-4 sm:[grid-auto-rows:170px] lg:[grid-auto-rows:190px]">
          {TILES.map((tile, index) => (
            <Reveal
              key={index}
              delay={0.06 * index}
              className={`overflow-hidden rounded-2xl border border-wood/10 ${tile.span}`}
            >
              {tile.type === "photo" ? (
                <PhotoTile objectPosition={tile.objectPosition} tint={tile.tint} />
              ) : tile.type === "instagram" ? (
                <InstagramTile />
              ) : (
                <SoonTile />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
