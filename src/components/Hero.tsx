import Image from "next/image";
import { ShieldCheck, Target, HeartHandshake } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/constants";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Segurança em cada movimento",
  },
  {
    icon: Target,
    title: "Foco no seu objetivo com estratégia",
  },
  {
    icon: HeartHandshake,
    title: "Respeito ao seu tempo e aos seus limites",
  },
];

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[62vh] min-h-[520px] w-full overflow-hidden bg-ink sm:h-[70vh] sm:min-h-[600px]">
        <Image
          src="/images/hero.jpeg"
          alt="Laila Bergamasco, professora de Educação Física e Pilates"
          fill
          priority
          className="object-cover object-[68%_2%] sm:object-[62%_12%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1480px] items-center px-6">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-light sm:mb-4 sm:text-base sm:tracking-[0.3em]">
              Sky Feet · Pilates Solo &amp; Estúdio
            </p>
            <h1 className="font-script text-5xl leading-[1.2] text-wood sm:whitespace-nowrap sm:text-7xl lg:text-8xl">
              Laila Bergamasco
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-wood/90 sm:mt-6 sm:text-xl">
              Professora de Educação Física e Pilates, unindo técnica e
              estratégia para você treinar com segurança, alcançar seus
              objetivos e respeitar os limites do seu corpo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-semibold text-ink shadow-lg shadow-ink/40 transition-colors hover:bg-orange-light sm:px-8 sm:py-4"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Agendar pelo WhatsApp
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border border-wood/40 px-7 py-3.5 text-base font-semibold text-wood transition-colors hover:border-orange hover:text-orange-light sm:px-8 sm:py-4"
              >
                Conhecer os serviços
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 divide-y divide-wood/15 px-6 py-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-9">
          {FEATURES.map(({ icon: Icon, title }) => (
            <div
              key={title}
              className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0 sm:justify-center sm:gap-4 sm:px-6 sm:py-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange/60 text-orange sm:h-12 sm:w-12">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
              </span>
              <span className="text-sm font-semibold uppercase tracking-wide text-wood sm:text-base">
                {title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
