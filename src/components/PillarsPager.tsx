"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

const PAGES = [
  [PILLARS[0], PILLARS[1]],
  [PILLARS[2], PILLARS[3]],
];

export function PillarsPager() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setPage((current) => (current + 1) % PAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[248px] sm:min-h-[196px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {PAGES[page].map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="group relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-white/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:bg-white hover:shadow-lg hover:shadow-ink/10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-4 font-display text-6xl font-bold text-ink/[0.04] transition-colors duration-300 group-hover:text-orange/10"
                >
                  {String(page * 2 + index + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-ink">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="relative mt-4 text-lg font-semibold text-ink">
                  {title}
                </h3>
                <p className="relative mt-1.5 text-base leading-relaxed text-ink/70">
                  {description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 sm:justify-start">
        {PAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ver conjunto ${i + 1} de diferenciais`}
            aria-current={i === page}
            onClick={() => setPage(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === page ? "w-6 bg-orange" : "w-1.5 bg-ink/20 hover:bg-ink/35"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
