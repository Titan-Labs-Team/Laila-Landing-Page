# Redesign mobile: Landing Page Laila Bergamasco (skill `redesign-existing-projects`)

## Contexto

O usuário reportou que no mobile a landing page "não está boa": os componentes aparecem
empilhados um embaixo do outro e os textos da Hero ficam apertados. Investigação confirmou a
causa raiz: o projeto (Next.js 16 + Tailwind v4, só utility classes inline, sem CSS customizado
além de tokens) usa **apenas os breakpoints `sm:` (640px) e `lg:` (1024px)** em todo o código —
não existe nenhum uso de `md:` (768px). Como resultado, várias seções (About, Location) só saem
do layout empilhado no breakpoint `lg:` (1024px), então **todo celular e a maioria dos tablets em
retrato** recebem a versão 100% empilhada. Na Hero, a caixa da imagem tem um "piso" de altura
(`min-h-[520px]`) que sozinho já consome quase toda a tela em aparelhos como iPhone SE, empurrando
CTA e headline para baixo da dobra, e o `h1` (fonte cursiva Dancing Script) está grande demais
(`text-5xl`) para o espaço mobile, lendo como apertado.

O objetivo é aplicar o processo da skill instalada `redesign-existing-projects`
(Scan → Diagnose → Fix, mudanças pequenas e reversíveis, sem trocar stack/dependências, sem
reescrever do zero) para resolver especificamente esse problema de conversão mobile — não é um
rebrand nem uma reescrita visual. Paleta de cores e fontes atuais permanecem; nenhuma nova seção,
copy ou imagem é adicionada. O desktop (`lg:` 1024px+) não deve mudar visualmente.

Este plano cobre apenas a fase de planejamento/auditoria — a implementação será adotada depois,
conforme pedido pelo usuário ("vamos adotar depois").

## Diagnóstico (auditoria)

| Arquivo | Problema | Severidade |
|---|---|---|
| `Hero.tsx` | Caixa da imagem `h-[62vh] min-h-[520px]` — o piso de 520px consome ~78% da tela em 375×667, empurrando CTA/headline para baixo da dobra; `vh` (não `dvh`) também sofre com a barra do Safari iOS | Crítico |
| `Hero.tsx` | `h1` em fonte cursiva a `text-5xl` dentro de coluna estreita, sem controle de quebra no mobile → título apertado (causa direta da reclamação) | Crítico |
| `Hero.tsx` | Barra de 3 "trust features" fica `grid-cols-1` (empilhada, 3 linhas) até `sm:` 640px — soma altura de rolagem logo no topo | Alto |
| `Hero.tsx` | Dois botões CTA em `flex flex-wrap` podem quebrar em 2 linhas desalinhadas em telas de 320–360px | Médio |
| `Hero.tsx` | `<Image fill>` sem `sizes` — pode baixar imagem maior que o necessário no mobile (LCP) | Alto |
| `About.tsx` | `grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]` — fica empilhado até 1024px (celulares e tablets inteiros) | Crítico |
| `Location.tsx` | `grid-cols-1 lg:grid-cols-2` — mesmo problema: endereço/mapa empilhados até 1024px | Crítico |
| `Services.tsx` / `Schedule.tsx` / `Gallery.tsx` / `Footer.tsx` | Já usam `sm:`→`lg:` de forma progressiva e razoável, sem "buraco" | Ok, não mexer |
| Todos os componentes | Literal `max-w-[1480px]` + `px-6` repetido em 9 lugares, sem token compartilhado | Médio (manutenção) |
| `Header.tsx` | Menu mobile abre/fecha sem transição; hambúrguer com área de toque justa | Baixo (polimento) |
| `WhatsAppButton.tsx` / `layout.tsx` | FAB fixo não respeita `safe-area-inset` (notch/gesture bar); sem `viewport-fit=cover` | Baixo (polimento) |

## Plano de correção (ordem de prioridade)

**Prioridade 1 — Layout/empilhamento (raiz da reclamação)**

1. **Hero — altura da imagem** (`Hero.tsx`, div wrapper da imagem): trocar
   `h-[62vh] min-h-[520px] sm:h-[70vh] sm:min-h-[600px]` por
   `h-[58dvh] min-h-[420px] sm:h-[64dvh] sm:min-h-[520px] lg:h-[70dvh] lg:min-h-[600px]`
   — usa `dvh` (corrige o bug da barra do Safari) e baixa o piso mínimo para liberar espaço acima
   da dobra em telas pequenas. Desktop (`lg:`) mantém os valores atuais.
2. **Hero — título** (`h1`): trocar `text-5xl leading-[1.2] ... sm:whitespace-nowrap` por
   `text-4xl leading-[1.15] whitespace-normal sm:whitespace-nowrap sm:text-7xl lg:text-8xl` —
   fonte cursiva menor no mobile lê melhor que forçar 48px numa coluna estreita. Validar
   visualmente em 320–390px após a mudança; ajuste fino de tamanho é aceitável se necessário.
3. **Hero — CTAs**: trocar `flex flex-wrap gap-3` por `flex flex-col gap-3 sm:flex-row sm:gap-4`,
   com `w-full sm:w-auto` nos dois links — garante empilhamento previsível em largura total no
   mobile em vez de quebra de linha desigual.
4. **Hero — barra de features**: trocar `grid-cols-1 divide-y ... sm:grid-cols-3 sm:divide-x` por
   `grid-cols-3 divide-x` incondicional (3 colunas sempre), com cada item em `flex-col
   items-center text-center` e rótulo menor no mobile (`text-[11px] sm:text-base`) — elimina o
   empilhamento logo abaixo da Hero em qualquer celular.
5. **About — split imagem/texto** (`About.tsx` linha 34): trocar `grid-cols-1
   lg:grid-cols-[0.85fr_1.15fr] lg:items-center` por `grid-cols-1
   md:grid-cols-[0.85fr_1.15fr] md:items-center` (mantendo `gap-10 md:gap-14`) — passa a
   virar 2 colunas a partir de 768px em vez de 1024px. Como o valor de `lg:` já é herdado do
   `md:` no cascade mobile-first do Tailwind, o desktop fica idêntico.
6. **Location — split endereço/mapa** (`Location.tsx` linha 12): mesma troca de breakpoint,
   `grid-cols-1 lg:grid-cols-2` → `grid-cols-1 md:grid-cols-2 md:items-center`
   (`gap-10 md:gap-12`).
7. **Services, Schedule, Gallery, Footer**: nenhuma mudança de breakpoint — já não têm o
   problema (progressão `sm:`→`lg:` já é adequada). Mantém o conjunto de mudanças mínimo.

**Prioridade 2 — Hero, itens restantes**

8. Adicionar `sizes="100vw"` explícito no `<Image fill>` da Hero (silencia warning do Next e
   deixa a intenção explícita); compressão do arquivo `hero.jpeg` (2.1MB) fica fora de escopo
   deste pass (exigiria novo asset).
9. Overlay/gradiente da Hero: manter como está — só reavaliar visualmente depois das mudanças
   1–4, sem alteração preventiva.

**Prioridade 3 — Extração do container repetido (opcional, baixo risco)**

10. Adicionar um `@utility container-section` em `globals.css` (mecanismo nativo do Tailwind v4,
    já usado no arquivo para tokens) equivalente a `mx-auto max-w-[1480px] px-6`, e substituir
    esse literal nos 9 pontos onde se repete (Header, Hero×2, About, Services, Schedule, Gallery,
    Location, Footer). CSS final idêntico — risco visual zero. Fazer por último, depois de
    validar as mudanças de layout, para não misturar nos diffs de revisão. Pode ser descartado
    sem impacto se preferirem não mexer nesses arquivos agora.

**Prioridade 4 — Polimento secundário (opcional, baixo risco/baixo esforço)**

11. Transição no menu mobile do Header (`overflow-hidden transition-[max-height] duration-200`,
    trocando o render condicional `{open && ...}` por controle via `max-h-0`/`max-h-96`).
12. Área de toque do botão hambúrguer: `p-2 -m-2` (mantém tamanho visual, aumenta hit-area).
13. `viewport-fit=cover` via `export const viewport` em `layout.tsx` + ajustar
    `WhatsAppButton.tsx` para somar `env(safe-area-inset-bottom)`/`env(safe-area-inset-right)` ao
    posicionamento, evitando sobreposição com a barra de gestos em iPhones com notch.
14. Estados `active:scale-[0.98]` e `focus-visible:outline` nos CTAs principais (feedback tátil
    e acessibilidade) — hover states já existem e estão consistentes em todo o site, não é gap.

## Arquivos críticos

- `src/components/Hero.tsx` — maior volume de mudanças (altura, título, CTAs, feature bar, sizes)
- `src/components/About.tsx` — troca de breakpoint `lg:`→`md:`
- `src/components/Location.tsx` — troca de breakpoint `lg:`→`md:`
- `src/components/Header.tsx` — polimento (transição menu, tap target)
- `src/components/WhatsAppButton.tsx` — polimento (safe-area)
- `src/app/layout.tsx` — polimento (`viewport` export)
- `src/app/globals.css` — opcional, `@utility container-section`

Sem novas dependências; tudo usa o stack atual (Tailwind v4 utility classes + recursos nativos
do Next.js 16).

## Verificação

1. `npm run dev` e testar em larguras: 320, 375, 390, 430, 640, 768, 820, 1024, 1280px
   (DevTools device toolbar).
2. Em 375×667: confirmar que headline, subtexto e ao menos o início dos CTAs da Hero ficam
   visíveis sem rolar (valida item 1).
3. Em 320–360px: confirmar que os dois CTAs da Hero ficam em coluna única, sem quebra
   desalinhada (valida item 3).
4. Em 640–767px: About e Location continuam empilhados (esperado, `md:` é 768px).
5. Em 768–1023px: About e Location já aparecem em 2 colunas — checagem chave da correção do
   "buraco" de breakpoint (valida itens 5–6).
6. Em 1024px+: comparar visualmente com a versão atual em produção — deve ficar idêntico
   (confirma que nada mudou no desktop).
7. `Grep -n "grid-cols-1.*lg:grid-cols" src/components` — não deve sobrar nenhum outro "buraco"
   de breakpoint não tratado.
8. Se o item 10 (container-section) for aplicado: `Grep -n "max-w-\[1480px\]" src/components`
   deve retornar zero ocorrências.
9. `npx tsc --noEmit` e `npm run build` para garantir que Tailwind v4 compila as novas classes
   arbitrárias (`h-[58dvh]`, `min-h-[420px]`, etc.) sem erros.
10. Checagem manual da transição do menu mobile e do posicionamento do botão WhatsApp em
    simulação de iPhone com notch (Safari responsive mode → "simulate safe area"), se os itens
    de polimento (11–13) forem incluídos.
