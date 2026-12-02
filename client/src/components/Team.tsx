import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Globe2, Linkedin, Mail } from "lucide-react";
import { TEAM } from "@/data/site";

export default function Team() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (next: number) => {
    const clamped = Math.max(0, Math.min(TEAM.length - 1, next));
    setIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <section
      id="studio"
      className="relative scroll-mt-nav overflow-hidden border-t border-neutral-200/70 bg-[#fbfbfe] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-purple-100/60 blur-[80px]" />
      <div className="relative mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
              <Globe2 className="h-3.5 w-3.5" />
              Brasil 🇧🇷 &amp; Global 🌍
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl">
              O Time Central
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Parcerias com clientes no mundo inteiro sustentadas por engenharia full-stack própria e direta do Brasil 🇧🇷.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo(index - 1)}
              aria-label="Membro anterior"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(index + 1)}
              aria-label="Próximo membro"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:mt-8 sm:gap-5"
        >
          {TEAM.map((member, memberIndex) => (
            <article
              key={member.id}
              id={`carousel-card-${member.id}`}
              className="group min-w-[86%] snap-center overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition-all hover:border-[#6d28d9]/30 hover:shadow-md sm:min-w-[46%] lg:min-w-0 lg:flex-1"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-950 via-[#24103f] to-[#6d28d9]">
                <div className="absolute inset-0 grid-lines opacity-60" />
                <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#a855f7]/40 blur-3xl" />
                <div className="relative flex flex-col items-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 font-display text-2xl font-extrabold text-white backdrop-blur-md">
                    {member.initials}
                  </span>
                  <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200">
                    {member.badge}
                  </span>
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                  {member.flag} {member.location}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-[#0e0e0e]">{member.name}</h3>
                <p className="text-[11px] font-semibold text-[#6d28d9]">
                  {member.role} • {member.flag} {member.location}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">{member.tagline}</p>
                <div className="mt-3 flex items-center gap-2 border-t border-neutral-100 pt-3">
                  <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[10px] font-semibold text-neutral-600">
                    <Linkedin className="h-3 w-3" /> LinkedIn
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[10px] font-semibold text-neutral-600">
                    <Mail className="h-3 w-3" /> Contato
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 flex justify-center gap-1.5 lg:hidden">
          {TEAM.map((member, dotIndex) => (
            <button
              key={member.id}
              type="button"
              aria-label={`Ir para o membro ${dotIndex + 1}`}
              onClick={() => scrollTo(dotIndex)}
              className={`h-1.5 rounded-full transition-all ${
                index === dotIndex ? "w-6 bg-[#6d28d9]" : "w-1.5 bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
