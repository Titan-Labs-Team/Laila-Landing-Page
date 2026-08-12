import { ArrowRight, Clock, MessageCircle, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";
import { Reveal } from "@/components/motion/Reveal";

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-grain bg-wood py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="animate-float-a pointer-events-none absolute -left-16 top-8 h-72 w-72 rounded-full bg-orange/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-b pointer-events-none absolute -right-12 bottom-0 h-80 w-80 rounded-full bg-wood-deep/30 blur-[110px]"
      />

      <div className="container-page relative flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-orange/30 bg-orange/10 text-orange-dark">
            <Sparkles className="h-5 w-5" strokeWidth={2} />
          </span>
          <p className="mt-4 text-base font-semibold uppercase tracking-[0.3em] text-orange-dark">
            Vamos começar?
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl font-bold text-balance text-ink sm:text-6xl">
            Dê o próximo passo no seu{" "}
            <span className="font-script text-5xl text-orange-dark sm:text-7xl">
              Pilates
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
            Fale agora com a Laila pelo WhatsApp e agende sua aula na Sky
            Feet — solo ou estúdio, no ritmo certo para o seu corpo.
          </p>

          <a
            href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-full bg-orange px-9 py-4 text-lg font-semibold text-ink shadow-xl shadow-orange/20 transition-all hover:-translate-y-0.5 hover:bg-orange-light hover:shadow-2xl hover:shadow-orange/30 active:translate-y-0"
          >
            <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-1/3 -skew-x-12 bg-white/30 transition-all duration-700 ease-out group-hover:left-[130%]" />
            <WhatsAppIcon className="h-5 w-5" />
            Agendar pelo WhatsApp
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink/60">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-orange-dark" strokeWidth={2} />
              Atendimento direto com a Laila
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-orange-dark" strokeWidth={2} />
              Resposta rápida pelo WhatsApp
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
