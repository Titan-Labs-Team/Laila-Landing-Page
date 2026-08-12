"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  PersonStanding,
  Settings2,
  UserRound,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappLink } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

const SERVICES = [
  {
    icon: PersonStanding,
    title: "Pilates Solo",
    description:
      "Exercícios com o peso do próprio corpo e pequenos acessórios, trabalhando controle, respiração e consciência corporal.",
    objectPosition: "68% 15%",
    tint: "none" as const,
  },
  {
    icon: Settings2,
    title: "Pilates Estúdio",
    description:
      "Aulas com equipamentos (Reformer, Cadillac, Chair e Barrel) na Sky Feet, para ganho de força, mobilidade e reabilitação.",
    objectPosition: "30% 45%",
    tint: "orange" as const,
  },
  {
    icon: UserRound,
    title: "Aulas individuais",
    description:
      "Atendimento 1 a 1, com atenção total à sua postura, evolução e objetivos específicos.",
    objectPosition: "80% 60%",
    tint: "ink" as const,
  },
  {
    icon: Users,
    title: "Aulas em grupo",
    description:
      "Turmas reduzidas, com acompanhamento próximo, ótimo custo-benefício e ambiente motivador.",
    objectPosition: "50% 20%",
    tint: "none" as const,
  },
];

function ServicePhoto({
  objectPosition,
  tint,
}: {
  objectPosition: string;
  tint: "none" | "ink" | "orange";
}) {
  return (
    <>
      <Image
        src="/images/hero.jpeg"
        alt="Laila Bergamasco em aula de pilates na Sky Feet"
        fill
        style={{ objectPosition }}
        className={`object-cover ${
          tint === "orange" ? "grayscale-[55%] contrast-110" : ""
        } ${tint === "ink" ? "grayscale" : ""}`}
      />
      {tint === "orange" && (
        <div className="absolute inset-0 bg-orange/30 mix-blend-multiply" />
      )}
      {tint === "ink" && (
        <div className="absolute inset-0 bg-ink/40 mix-blend-multiply" />
      )}
    </>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = SERVICES[active];

  return (
    <section id="servicos" className="bg-grain bg-ink py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange">
            Serviços
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance text-wood sm:text-5xl">
            Um plano de treino para cada objetivo
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-wood/75">
            Formatos flexíveis para você treinar do jeito que faz sentido
            para o seu corpo e sua rotina.
          </p>
        </Reveal>

        {/* Desktop: tab list + detail panel */}
        <Reveal
          delay={0.1}
          className="mt-14 hidden lg:grid lg:grid-cols-[0.42fr_0.58fr] lg:gap-10"
        >
          <div className="flex flex-col gap-1.5">
            {SERVICES.map((service, index) => {
              const isActive = index === active;
              return (
                <button
                  key={service.title}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`group flex items-center gap-4 rounded-xl px-5 py-4 text-left transition-colors duration-300 ${
                    isActive ? "bg-ink-soft" : "hover:bg-ink-soft/50"
                  }`}
                >
                  <span
                    className={`font-display text-sm font-semibold tabular-nums transition-colors duration-300 ${
                      isActive ? "text-orange" : "text-wood/30"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                      isActive ? "bg-orange text-ink" : "bg-orange/10 text-orange"
                    }`}
                  >
                    <service.icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span
                    className={`font-display text-lg font-semibold transition-colors duration-300 ${
                      isActive ? "text-wood" : "text-wood/55"
                    }`}
                  >
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[26rem] overflow-hidden rounded-3xl border border-wood/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col justify-end"
              >
                <ServicePhoto
                  objectPosition={current.objectPosition}
                  tint={current.tint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                <div className="relative z-10 p-8">
                  <h3 className="font-display text-2xl font-bold text-wood">
                    {current.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-wood/80">
                    {current.description}
                  </p>
                  <a
                    href={whatsappLink(
                      `Olá, Laila! Quero saber mais sobre ${current.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-orange-light active:translate-y-0"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Perguntar no WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Mobile / tablet: accordion */}
        <div className="mt-14 flex flex-col gap-3 lg:hidden">
          {SERVICES.map((service, index) => {
            const isOpen = index === openIndex;
            return (
              <Reveal
                key={service.title}
                delay={0.06 * index}
                className="overflow-hidden rounded-2xl border border-wood/15 bg-ink-soft"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange/15 text-orange">
                      <service.icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="font-display flex-1 text-lg font-semibold text-wood">
                      {service.title}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-wood/50 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="relative mx-5 mb-5 aspect-[16/10] overflow-hidden rounded-xl">
                          <ServicePhoto
                            objectPosition={service.objectPosition}
                            tint={service.tint}
                          />
                        </div>
                        <div className="px-5 pb-5">
                          <p className="text-base leading-relaxed text-wood/70">
                            {service.description}
                          </p>
                          <a
                            href={whatsappLink(
                              `Olá, Laila! Quero saber mais sobre ${service.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-orange-light transition-colors hover:text-orange"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            Perguntar no WhatsApp
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
