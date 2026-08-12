export const WHATSAPP_NUMBER = "5516997889068";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Laila! Vi seu site e gostaria de agendar uma aula de pilates.";

export const ADDRESS = {
  line1: "Av. Dr. Tancredo de Almeida Neves, 553",
  line2: "Parque Santa Mônica, São Carlos - SP, 13561-260",
  studio: "Sky Feet",
  mapsQuery:
    "Av. Dr. Tancredo de Almeida Neves, 553 - Parque Santa Monica, São Carlos - SP, 13561-260",
};

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#horarios", label: "Horários" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#localizacao", label: "Localização" },
];
