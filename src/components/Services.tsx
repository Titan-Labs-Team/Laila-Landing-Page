import { PersonStanding, Settings2, UserRound, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappLink } from "@/lib/constants";

const SERVICES = [
  {
    icon: PersonStanding,
    title: "Pilates Solo",
    description:
      "Exercícios com o peso do próprio corpo e pequenos acessórios, trabalhando controle, respiração e consciência corporal.",
  },
  {
    icon: Settings2,
    title: "Pilates Estúdio",
    description:
      "Aulas com equipamentos (Reformer, Cadillac, Chair e Barrel) na Sky Feet, para ganho de força, mobilidade e reabilitação.",
  },
  {
    icon: UserRound,
    title: "Aulas individuais",
    description:
      "Atendimento 1 a 1, com atenção total à sua postura, evolução e objetivos específicos.",
  },
  {
    icon: Users,
    title: "Aulas em grupo",
    description:
      "Turmas reduzidas, com acompanhamento próximo, ótimo custo-benefício e ambiente motivador.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-6">
        <div className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange">
            Serviços
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-wood sm:text-5xl">
            Um plano de treino para cada objetivo
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-wood/75">
            Formatos flexíveis para você treinar do jeito que faz sentido
            para o seu corpo e sua rotina.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col rounded-2xl border border-wood/15 bg-ink-soft p-7 transition-colors hover:border-orange/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/15 text-orange">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <h3 className="font-display mt-6 text-xl font-semibold text-wood">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-wood/70">
                {description}
              </p>
              <a
                href={whatsappLink(
                  `Olá, Laila! Quero saber mais sobre ${title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-orange-light transition-colors hover:text-orange"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Perguntar no WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
