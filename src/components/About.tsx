import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PillarsPager } from "@/components/PillarsPager";

export function About() {
  return (
    <section id="sobre" className="bg-wood py-20 sm:py-28">
      <div className="container-page grid grid-cols-1 gap-14 md:grid-cols-[0.85fr_1.15fr] md:items-stretch">
        <Reveal direction="left" className="relative mx-auto h-full w-full max-w-sm md:mx-0">
          <div
            className="absolute -left-8 -top-8 h-56 w-56 rounded-full bg-orange/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative h-full min-h-[22rem] w-full overflow-hidden rounded-[2rem] border-4 border-ink/90 shadow-xl shadow-ink/10">
            <Image
              src="/images/hero.jpeg"
              alt="Laila Bergamasco em aula de pilates na Sky Feet"
              fill
              className="object-cover object-[75%_10%]"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-wood-dark/40 bg-white/95 px-5 py-2.5 shadow-lg shadow-ink/15 md:left-6 md:translate-x-0">
            <Sparkles className="h-4 w-4 shrink-0 text-orange-dark" strokeWidth={2} />
            <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-ink sm:text-sm">
              Educação Física · Pilates
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
              Sobre a Laila
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance text-ink sm:text-5xl">
              Técnica, escuta e estratégia em cada aula
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
              Laila Bergamasco é professora de Educação Física e professora de
              Pilates Solo e Estúdio na Sky Feet. Seu trabalho une técnica
              apurada, escuta atenta e planejamento estratégico para montar
              aulas seguras e sob medida — seja para reabilitação, performance
              ou qualidade de vida.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <PillarsPager />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
