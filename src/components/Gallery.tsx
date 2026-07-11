import { Camera } from "lucide-react";

/**
 * Substitua estes 6 espaços por fotos reais de aulas/turmas:
 * 1. Adicione os arquivos em `public/images/gallery/` (ex: turma-1.jpg)
 * 2. Troque cada <PlaceholderTile /> por <Image src="/images/gallery/turma-1.jpg" ... fill className="object-cover" />
 */
const SLOTS = new Array(6).fill(null);

function PlaceholderTile() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-ink-soft to-ink text-wood/40">
      <Camera className="h-8 w-8" strokeWidth={1.5} />
      <span className="text-sm font-medium uppercase tracking-widest">
        Foto em breve
      </span>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="galeria" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-6">
        <div className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange">
            Galeria
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-wood sm:text-5xl">
            Registros das aulas e turmas
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-wood/75">
            Um pouco do dia a dia das aulas na Sky Feet.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {SLOTS.map((_, i) => (
            <div
              key={i}
              className="aspect-square overflow-hidden rounded-2xl border border-wood/10"
            >
              <PlaceholderTile />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
