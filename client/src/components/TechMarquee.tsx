import { TECH_STACK } from "@/data/site";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <div className="mask-fade-x overflow-hidden">
      <div
        className="animate-marquee flex w-max items-center gap-3 py-1.5"
        style={reverse ? { animationDirection: "reverse", animationDuration: "52s" } : undefined}
      >
        {items.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0075f7]" />
            <span className="whitespace-nowrap text-xs font-semibold text-white/90">{item.name}</span>
            <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-widest text-neutral-500">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-neutral-950 py-8 text-white sm:py-10">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[700px] -translate-x-1/2 rounded-full bg-[#1430d8]/25 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:max-w-[1400px]">
        <div className="mb-5 flex flex-col items-center gap-1.5 text-center sm:mb-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
            Ecossistema Tecnológico do Estúdio
          </span>
          <p className="flex items-center gap-2 text-xs font-medium text-neutral-300 sm:text-sm">
            <span className="h-1 w-1 rounded-full bg-[#0075f7]" />
            Alimentando as 7 disciplinas com ferramentas modernas de engenharia e criação
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Row />
          <Row reverse />
        </div>
      </div>
    </section>
  );
}
