import { Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappLink } from "@/lib/constants";

const SCHEDULE = [
  { day: "Segunda-feira", slots: ["07:00", "08:00", "09:15", "17:00", "18:00"] },
  { day: "Terça-feira", slots: ["07:00", "09:15", "16:00", "18:00", "19:00"] },
  { day: "Quarta-feira", slots: ["07:00", "08:00", "09:15", "17:00", "18:00"] },
  { day: "Quinta-feira", slots: ["07:00", "09:15", "16:00", "18:00", "19:00"] },
  { day: "Sexta-feira", slots: ["07:00", "08:00", "09:15", "17:00"] },
  { day: "Sábado", slots: ["08:00", "09:00", "10:00"] },
];

export function Schedule() {
  return (
    <section id="horarios" className="bg-wood py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-6">
        <div className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Horários
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-ink sm:text-5xl">
            Turmas ao longo da semana
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Exemplo de grade semanal — os horários variam conforme a
            disponibilidade de vagas. Confirme o melhor horário para você
            pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCHEDULE.map(({ day, slots }) => (
            <div
              key={day}
              className="rounded-2xl border border-wood-dark/50 bg-white/40 p-6"
            >
              <h3 className="font-display text-xl font-semibold text-ink">
                {day}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <span
                    key={slot}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-wood"
                  >
                    <Clock className="h-4 w-4 text-orange" />
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-orange/30 bg-ink px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-orange-light"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Confirmar horário
          </a>
        </div>
      </div>
    </section>
  );
}
