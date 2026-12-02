import { useMemo, useState } from "react";
import { BadgeCheck, ChevronDown, PenLine, Star, Users } from "lucide-react";
import { REVIEWS, type Review } from "@/data/site";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((value) => {
        const fill = Math.min(1, Math.max(0, rating - value + 1));
        return (
          <span key={value} className="relative inline-block h-3.5 w-3.5">
            <Star className="absolute inset-0 h-3.5 w-3.5 text-neutral-300" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

interface ReviewsProps {
  onLeaveReview: () => void;
  newReviews: Review[];
}

export default function Reviews({ onLeaveReview, newReviews }: ReviewsProps) {
  const [expanded, setExpanded] = useState(false);
  const reviews = useMemo(() => [...newReviews, ...REVIEWS], [newReviews]);

  const average = useMemo(() => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const visible = expanded ? reviews : reviews.slice(0, 6);

  return (
    <section
      id="reviews"
      className="relative scroll-mt-nav overflow-hidden border-t border-neutral-200/70 bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
              <BadgeCheck className="h-3.5 w-3.5" />
              Histórico Comprovado &amp; Sucesso de Clientes
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl md:text-5xl">
              Aprovado por Fundadores. <span className="text-gradient-purple">Movido por Resultados.</span>
            </h2>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Veja o que líderes de marcas internacionais e fundadores de startups dizem sobre nosso padrão de engenharia, qualidade de execução e comunicação.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#fbfbfe] px-4 py-2.5 shadow-2xs">
              <span className="font-display text-3xl font-extrabold text-[#0e0e0e]">{average}</span>
              <div>
                <Stars rating={Number(average)} />
                <p className="mt-0.5 text-[10px] font-semibold text-neutral-500">
                  • {reviews.length} Avaliações Verificadas
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLeaveReview}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-bold text-neutral-800 transition-colors hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
            >
              <PenLine className="h-3.5 w-3.5" />
              Deixar Avaliação
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-medium text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 100% de Sucesso nos Projetos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> Clientes no Mundo Todo
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {visible.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-[#fbfbfe] p-4 transition-colors hover:border-[#6d28d9]/30 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Stars rating={review.rating} />
                    <span className="text-[11px] font-bold text-neutral-700">{review.rating.toFixed(1)}</span>
                  </div>
                  <span className="rounded-full border border-purple-100 bg-purple-50 px-2 py-0.5 text-[9px] font-bold text-[#6d28d9]">
                    {review.projectType}
                  </span>
                </div>
                <p className="mt-2.5 text-[12px] leading-relaxed text-neutral-700">“{review.quote}”</p>
              </div>
              <div className="mt-4 flex items-center gap-2.5 border-t border-neutral-200/80 pt-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#6d28d9] to-[#a855f7] text-xs font-bold text-white">
                  {review.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-[11.5px] font-bold text-neutral-900">
                    {review.name} <span>{review.flag}</span>
                  </p>
                  <p className="truncate text-[10px] text-neutral-500">
                    {review.role} · {review.location}
                  </p>
                </div>
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[9px] font-semibold text-emerald-600">
                  <BadgeCheck className="h-3 w-3" /> Verificada
                </span>
              </div>
            </article>
          ))}
        </div>

        {reviews.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button
              id="reviews-toggle-btn"
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
            >
              {expanded ? "Mostrar Menos Avaliações" : `Mostrar Mais Avaliações (${reviews.length - 6})`}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
