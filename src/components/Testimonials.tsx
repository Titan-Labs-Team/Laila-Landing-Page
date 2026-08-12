import { Quote, UserRound } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "Espaço reservado para o depoimento de uma aluna ou aluno do Pilates Solo.",
    role: "Pilates Solo",
  },
  {
    quote:
      "Espaço reservado para o depoimento de uma aluna ou aluno do Pilates Estúdio.",
    role: "Pilates Estúdio",
  },
  {
    quote:
      "Espaço reservado para o depoimento de uma aluna ou aluno de aulas individuais.",
    role: "Aulas individuais",
  },
  {
    quote:
      "Espaço reservado para o depoimento de uma aluna ou aluno das aulas em grupo.",
    role: "Aulas em grupo",
  },
];

function TestimonialCard({ quote, role }: { quote: string; role: string }) {
  return (
    <div className="flex w-64 shrink-0 flex-col gap-4 rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-sm shadow-ink/5 sm:w-72 sm:p-7 min-h-[15rem] sm:min-h-[16rem]">
      <Quote className="h-7 w-7 text-orange/50" strokeWidth={1.5} />
      <p className="text-base leading-relaxed text-ink/80">&ldquo;{quote}&rdquo;</p>
      <div className="mt-auto flex flex-col items-center gap-3 pt-2 text-center">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink/10 text-ink/40">
          <UserRound className="h-6 w-6" strokeWidth={2} />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">Depoimento em breve</p>
          <p className="text-xs text-ink/55">{role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="depoimentos" className="bg-wood py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Depoimentos
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance text-ink sm:text-5xl">
            O que dizem sobre as aulas
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Espaço reservado para depoimentos reais de alunas e alunos —
            em breve, atualizado com as primeiras avaliações.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-6 px-page animate-marquee">
          {track.map((item, i) => (
            <TestimonialCard key={i} {...item} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
