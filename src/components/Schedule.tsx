"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, Moon, Sun, Sunrise } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappLink } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

const SCHEDULE = [
  { day: "Segunda-feira", short: "Seg", slots: ["07:00", "08:00", "09:15", "17:00", "18:00"] },
  { day: "Terça-feira", short: "Ter", slots: ["07:00", "09:15", "16:00", "18:00", "19:00"] },
  { day: "Quarta-feira", short: "Qua", slots: ["07:00", "08:00", "09:15", "17:00", "18:00"] },
  { day: "Quinta-feira", short: "Qui", slots: ["07:00", "09:15", "16:00", "18:00", "19:00"] },
  { day: "Sexta-feira", short: "Sex", slots: ["07:00", "08:00", "09:15", "17:00"] },
  { day: "Sábado", short: "Sáb", slots: ["08:00", "09:00", "10:00"] },
];

const PERIODS = [
  { label: "Manhã", icon: Sunrise, max: 12 },
  { label: "Tarde", icon: Sun, max: 18 },
  { label: "Noite", icon: Moon, max: 24 },
];

function groupByPeriod(slots: string[]) {
  return PERIODS.map((period, index) => ({
    ...period,
    slots: slots.filter((slot) => {
      const hour = Number(slot.split(":")[0]);
      const previousMax = PERIODS[index - 1]?.max ?? 0;
      return hour >= previousMax && hour < period.max;
    }),
  })).filter((group) => group.slots.length > 0);
}

type DayCard = { short: string; dayNumber: string; weekdayIndex: number };

function buildUpcomingDays(count: number, from: Date): DayCard[] {
  const result: DayCard[] = [];
  const cursor = new Date(from);
  cursor.setHours(0, 0, 0, 0);
  let offset = 0;

  while (result.length < count && offset < 21) {
    const candidate = new Date(cursor);
    candidate.setDate(cursor.getDate() + offset);
    const jsDay = candidate.getDay();
    if (jsDay !== 0) {
      const weekdayIndex = (jsDay + 6) % 7;
      result.push({
        short: SCHEDULE[weekdayIndex].short,
        dayNumber: String(candidate.getDate()).padStart(2, "0"),
        weekdayIndex,
      });
    }
    offset += 1;
  }
  return result;
}

function getNextClass(referenceDate: Date) {
  const nowMinutes = referenceDate.getHours() * 60 + referenceDate.getMinutes();
  const cursor = new Date(referenceDate);
  cursor.setHours(0, 0, 0, 0);

  for (let offset = 0; offset < 21; offset++) {
    const candidate = new Date(cursor);
    candidate.setDate(cursor.getDate() + offset);
    const jsDay = candidate.getDay();
    if (jsDay === 0) continue;

    const weekdayIndex = (jsDay + 6) % 7;
    const daySchedule = SCHEDULE[weekdayIndex];
    const slots = daySchedule.slots.filter((slot) => {
      if (offset !== 0) return true;
      const [hour, minute] = slot.split(":").map(Number);
      return hour * 60 + minute > nowMinutes;
    });

    if (slots.length > 0) {
      const dayLabel =
        offset === 0
          ? "hoje"
          : offset === 1
          ? "amanhã"
          : daySchedule.day.split("-")[0].toLowerCase();
      return { dayLabel, time: slots[0] };
    }
  }
  return null;
}

const FALLBACK_DAYS: DayCard[] = SCHEDULE.map((entry, index) => ({
  short: entry.short,
  dayNumber: "",
  weekdayIndex: index,
}));

export function Schedule() {
  const [days, setDays] = useState<DayCard[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [nextClass, setNextClass] = useState<{ dayLabel: string; time: string } | null>(null);

  useEffect(() => {
    const now = new Date();
    setDays(buildUpcomingDays(6, now));
    setNextClass(getNextClass(now));
  }, []);

  const dayList = days ?? FALLBACK_DAYS;
  const activeDay = dayList[activeIndex];
  const activeSchedule = SCHEDULE[activeDay.weekdayIndex];
  const groups = groupByPeriod(activeSchedule.slots);
  const isTodayActive = days !== null && activeIndex === 0;

  return (
    <section id="horarios" className="relative overflow-hidden bg-wood py-20 sm:py-28">
      <CalendarDays
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-ink/[0.03] sm:h-80 sm:w-80"
      />

      <div className="container-page relative">
        <Reveal className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Horários
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance text-ink sm:text-5xl">
            Turmas ao longo da semana
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Exemplo de grade semanal — os horários variam conforme a
            disponibilidade de vagas. Confirme o melhor horário para você
            pelo WhatsApp.
          </p>

          <AnimatePresence>
            {nextClass && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-orange/30 bg-orange/10 px-4 py-2"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-orange/70" />
                  <span className="relative h-2 w-2 rounded-full bg-orange" />
                </span>
                <span className="text-sm font-semibold text-orange-dark">
                  Próxima aula: {nextClass.dayLabel} às {nextClass.time}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {dayList.map((day, index) => {
              const isActive = index === activeIndex;
              const isToday = days !== null && index === 0;
              return (
                <button
                  key={`${day.weekdayIndex}-${day.dayNumber || index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`flex w-16 flex-col items-center gap-1 rounded-2xl px-2 py-2.5 transition-all duration-300 sm:w-[4.5rem] sm:py-3 ${
                    isActive
                      ? "-translate-y-0.5 bg-ink text-wood shadow-lg shadow-ink/25"
                      : "bg-white/50 text-ink/70 hover:bg-white/80"
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide sm:text-xs">
                    {day.short}
                  </span>
                  <span className="font-display text-lg font-bold tabular-nums sm:text-xl">
                    {day.dayNumber || "•"}
                  </span>
                  {isToday && (
                    <span
                      className={`h-1 w-1 rounded-full ${
                        isActive ? "bg-orange" : "bg-orange-dark"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative mt-6 min-h-[13rem] overflow-hidden rounded-2xl border border-wood-dark/50 bg-white/40 p-6 sm:min-h-[9rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-orange/10 blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDay.weekdayIndex}-${activeDay.dayNumber}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {activeSchedule.day}
                    {activeDay.dayNumber && (
                      <span className="text-ink/40"> · dia {activeDay.dayNumber}</span>
                    )}
                  </h3>
                  {isTodayActive && (
                    <span className="rounded-full bg-orange/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-orange-dark">
                      Hoje
                    </span>
                  )}
                </div>
                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
                  {groups.map(({ label, icon: Icon, slots }) => (
                    <div key={label}>
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink/50">
                        <Icon className="h-3.5 w-3.5 text-orange-dark" strokeWidth={2} />
                        {label}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {slots.map((slot) => (
                          <span
                            key={slot}
                            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold tabular-nums text-wood"
                          >
                            <Clock className="h-4 w-4 text-orange" />
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {groups.length === 0 && (
                    <p className="text-sm text-ink/50">
                      Sem turmas neste dia — confira os outros dias da semana.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-orange/30 bg-ink px-6 py-6 transition-shadow hover:shadow-lg hover:shadow-orange/10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base text-wood/85">
              <span className="font-semibold text-orange-light">
                Horários ilustrativos, sujeitos a alteração.
              </span>{" "}
              Vagas limitadas por turma — confirme a disponibilidade atual.
            </p>
            <a
              href={whatsappLink(
                "Olá, Laila! Gostaria de saber os horários disponíveis para aulas de pilates."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-orange-light active:translate-y-0"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Confirmar horário
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
