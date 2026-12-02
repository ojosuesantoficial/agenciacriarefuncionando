import { useMemo, useState } from "react";
import { ArrowRight, Check, Clipboard, Filter, Sparkles } from "lucide-react";
import { AI_STYLES, type AIStyle } from "@/data/aiStyles";

interface AIStyleGalleryProps {
  onSelectStyle: (style: AIStyle) => void;
}

const ALL_CATEGORIES = "Todos";
const ALL_CATEGORY_VISIBLE_LIMIT = 21;

export default function AIStyleGallery({ onSelectStyle }: AIStyleGalleryProps) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...Array.from(new Set(AI_STYLES.map((style) => style.category)))],
    [],
  );

  const visibleStyles = useMemo(
    () => category === ALL_CATEGORIES
      ? AI_STYLES.slice(0, ALL_CATEGORY_VISIBLE_LIMIT)
      : AI_STYLES.filter((style) => style.category === category),
    [category],
  );

  const copyPrompt = async (style: AIStyle) => {
    try {
      await navigator.clipboard.writeText(style.prompt);
      setCopiedId(style.id);
      window.setTimeout(() => setCopiedId((current) => current === style.id ? null : current), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="mt-6">
      <div className="mb-5 rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-fuchsia-50 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#a855f7]" />
              Catálogo completo
            </div>
            <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0e0e0e] sm:text-2xl">
              Escolha o estilo da sua próxima foto
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Explore os 141 estilos disponíveis, veja o resultado de cada proposta e envie sua escolha junto com o pedido de orçamento.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-purple-100 bg-white px-3 py-2 text-xs font-bold text-[#6d28d9]">
            <Filter className="h-3.5 w-3.5" />
            {category === ALL_CATEGORIES
              ? `7 linhas · ${AI_STYLES.length} no catálogo`
              : `${visibleStyles.length} ${visibleStyles.length === 1 ? "estilo" : "estilos"}`}
          </div>
        </div>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="Filtrar estilos por categoria">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-bold transition-colors sm:text-xs ${
              category === item
                ? "border-[#6d28d9] bg-[#6d28d9] text-white shadow-sm shadow-purple-600/20"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-purple-300 hover:text-[#6d28d9]"
            }`}
          >
            {item}
            <span className={`ml-1.5 ${category === item ? "text-purple-100" : "text-neutral-400"}`}>
              {item === ALL_CATEGORIES ? AI_STYLES.length : AI_STYLES.filter((style) => style.category === item).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleStyles.map((style) => (
          <article key={style.id} className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg">
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-100 via-purple-50 to-neutral-200">
              {failedImages.has(style.id) ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(168,85,247,0.25),transparent_42%),linear-gradient(145deg,#17121f,#39205d)] px-6 text-center text-white">
                  <Sparkles className="h-7 w-7 text-purple-200" />
                  <span className="mt-3 text-xs font-bold">{style.name}</span>
                  <span className="mt-1 max-w-[190px] text-[10px] leading-relaxed text-purple-100/75">
                    Preview original indisponível no CDN consultado.
                  </span>
                </div>
              ) : (
                <img
                  src={style.imageUrl}
                  alt={`Preview do estilo ${style.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={() => setFailedImages((current) => new Set(current).add(style.id))}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/65 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                  {style.category}
                </span>
                {!style.previewAvailableLocally && (
                  <span className="rounded-full border border-amber-200/50 bg-amber-950/40 px-2 py-1 text-[9px] font-semibold text-amber-100 backdrop-blur-md">
                    Origem indisponível
                  </span>
                )}
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-display text-sm font-extrabold leading-tight text-[#0e0e0e]">{style.name}</h4>
              <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-neutral-500">{style.prompt}</p>
              <div className="mt-4 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectStyle(style)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d28d9] px-3 py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-[#a855f7]"
                >
                  Quero Esse Estilo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => copyPrompt(style)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-2.5 text-[11px] font-bold text-[#6d28d9] transition-colors hover:bg-purple-100"
                >
                  {copiedId === style.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Clipboard className="h-3.5 w-3.5" />}
                  {copiedId === style.id ? "Prompt Copiado" : "Copiar Prompt"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
