import Image from "next/image";
import { GraduationCap, Layers, ClipboardList, Building2 } from "lucide-react";

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Formação sólida",
    description:
      "Graduada em Educação Física, com formação específica em Pilates Solo e Estúdio.",
  },
  {
    icon: Layers,
    title: "Solo & Estúdio",
    description:
      "Atua nos dois formatos, adaptando método e equipamentos ao momento de cada aluno.",
  },
  {
    icon: ClipboardList,
    title: "Plano sob medida",
    description:
      "Cada aula é pensada para o objetivo, o corpo e o ritmo de quem está treinando.",
  },
  {
    icon: Building2,
    title: "Estrutura Sky Feet",
    description:
      "Aulas realizadas na Sky Feet, com ambiente e equipamentos completos para treinar bem.",
  },
];

export function About() {
  return (
    <section id="sobre" className="bg-wood py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border-4 border-ink/90 shadow-xl shadow-ink/10 lg:mx-0">
          <Image
            src="/images/hero.jpeg"
            alt="Laila Bergamasco em aula de pilates na Sky Feet"
            fill
            className="object-cover object-[75%_10%]"
          />
        </div>

        <div>
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Sobre a Laila
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-ink sm:text-5xl">
            Técnica, escuta e estratégia em cada aula
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            Laila Bergamasco é professora de Educação Física e professora de
            Pilates Solo e Estúdio na Sky Feet. Seu trabalho une técnica
            apurada, escuta atenta e planejamento estratégico para montar
            aulas seguras e sob medida — seja para reabilitação, performance
            ou qualidade de vida.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-orange">
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-ink/70">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
