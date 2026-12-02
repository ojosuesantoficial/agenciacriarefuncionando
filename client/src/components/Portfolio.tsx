import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  LayoutGrid,
  List,
  Play,
  Search,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_CATEGORIES, PROJECTS, type BusinessCategory, type Project } from "@/data/site";

interface PortfolioProps {
  onOpenProject: (project: Project) => void;
}

const FALLBACK_BUSINESS_CATEGORY: BusinessCategory = "Designers";

export default function Portfolio({ onOpenProject }: PortfolioProps) {
  const [category, setCategory] = useState<BusinessCategory | "Todos">("Todos");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showAll, setShowAll] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const businessCategory = project.businessCategory ?? FALLBACK_BUSINESS_CATEGORY;
      const matchesCategory = category === "Todos" || businessCategory === category;
      const matchesTerm =
        !term ||
        project.title.toLowerCase().includes(term) ||
        project.subcategory.toLowerCase().includes(term) ||
        project.category.toLowerCase().includes(term) ||
        businessCategory.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [category, query]);

  const visible = showAll ? filtered : filtered.slice(0, 9);

  const scrollCategories = (direction: "back" | "forward") => {
    categoriesRef.current?.scrollBy({
      left: direction === "forward" ? 280 : -280,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-nav overflow-hidden border-t border-neutral-200/80 bg-[#fbfbfe] px-4 py-10 text-[#0e0e0e] sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[300px] w-[340px] -translate-x-1/2 bg-gradient-to-b from-purple-100/50 via-violet-50/30 to-transparent blur-[100px] sm:w-[600px] sm:h-[400px] md:w-[900px]" />

      <div className="mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#a855f7]" />
              <span>Trabalhos Selecionados</span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-500">{PROJECTS.length} Projetos em Destaque</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl md:text-5xl">
              Feito com Precisão. <span className="text-gradient-purple">Entregue no Mundo Todo.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Uma seleção de plataformas web prontas para produção, experiências 3D interativas, lojas de referência e sistemas visuais criativos entregues para clientes ambiciosos no mundo inteiro.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 lg:min-w-[340px]">
            {[
              ["100%", "Ao Vivo & Testado", "Pronto para produção"],
              [String(PROJECTS.length), "Projetos em Destaque", "Entregas globais"],
              ["95+", "Velocidade & Qualidade", "Core Web Vitals"],
            ].map(([value, label, sub]) => (
              <div key={label} className="rounded-xl border border-neutral-200 bg-white/80 p-2.5 text-center shadow-2xs backdrop-blur-sm">
                <p className="font-display text-lg font-extrabold text-[#6d28d9] sm:text-xl">{value}</p>
                <p className="text-[9px] font-semibold leading-tight text-neutral-700 sm:text-[10px]">{label}</p>
                <p className="mt-0.5 hidden text-[9px] text-neutral-400 sm:block">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="mt-6 rounded-2xl border border-neutral-200/90 bg-white p-2.5 shadow-2xs sm:mt-8 sm:p-3">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
                <input
                  id="portfolio-search-input"
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar sites por nome ou tipo..."
                  className="h-9 w-full rounded-full border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-xs text-neutral-800 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#6d28d9]/40 focus:bg-white"
                />
              </div>
              <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-label="Visualização em grade"
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    view === "grid" ? "bg-white text-[#6d28d9] shadow-xs" : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-label="Visualização em lista"
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    view === "list" ? "bg-white text-[#6d28d9] shadow-xs" : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-neutral-500">
              <span className="text-[#6d28d9]">{filtered.length}</span> de {PROJECTS.length} projetos
            </span>
          </div>

          <div className="mt-2.5 flex items-center gap-2" aria-label="Navegação das categorias de sites">
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              Categorias ({PORTFOLIO_CATEGORIES.length})
            </span>
            <button
              type="button"
              onClick={() => scrollCategories("back")}
              aria-label="Ver categorias anteriores"
              title="Categorias anteriores"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition-colors hover:border-purple-400 hover:bg-purple-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <div ref={categoriesRef} className="min-w-0 flex-1 overflow-x-auto pb-0.5 no-scrollbar" aria-label="Filtrar sites por categoria">
              <div className="flex min-w-max items-center gap-1.5 sm:gap-2">
                {PORTFOLIO_CATEGORIES.map((item) => {
                  const count =
                    item === "Todos"
                      ? PROJECTS.length
                      : PROJECTS.filter((project) => (project.businessCategory ?? FALLBACK_BUSINESS_CATEGORY) === item).length;
                  const isActive = category === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      id={`portfolio-cat-tab-${item === "Todos" ? "all" : item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      onClick={() => setCategory(item)}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-[#6d28d9] text-white shadow-xs"
                          : "border border-neutral-200/80 bg-neutral-50 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950"
                      }`}
                    >
                      <span>{item}</span>
                      <span
                        className={`rounded-full px-1.5 text-[10px] font-bold ${
                          isActive ? "bg-white/20 text-white" : "border border-neutral-200/70 bg-white text-neutral-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              type="button"
              onClick={() => scrollCategories("forward")}
              aria-label="Ver próximas categorias"
              title="Próximas categorias"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition-colors hover:border-purple-400 hover:bg-purple-50"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-white/60 p-10 text-center">
            <p className="text-sm font-semibold text-neutral-700">Nenhum projeto encontrado para essa busca.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("Todos");
              }}
              className="mt-3 rounded-full bg-[#6d28d9] px-4 py-2 text-xs font-bold text-white"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
                : "mt-5 flex flex-col gap-3 sm:mt-6"
            }
          >
            {visible.map((project) => (
              <article
                key={project.id}
                id={`portfolio-card-${project.id}`}
                onClick={() => onOpenProject(project)}
                className={`group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#6d28d9]/40 hover:shadow-[0_20px_40px_rgba(109,40,217,0.12)] ${
                  view === "list" ? "flex flex-col sm:flex-row" : "flex flex-col"
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-gradient-to-br from-[#10131a] via-[#252b38] to-[#0d0f14] ${
                    view === "list" ? "aspect-[16/10] sm:aspect-auto sm:h-auto sm:w-72 sm:shrink-0" : "aspect-[16/11]"
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-1.5 transition-transform duration-700 group-hover:scale-[1.03] sm:p-2"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
                    <span className="rounded-full bg-neutral-950/75 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
                      {project.businessCategory ?? FALLBACK_BUSINESS_CATEGORY}
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md">
                    {project.subcategory}
                  </span>
                  {project.type === "video" && (
                    <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#6d28d9] shadow-md">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                  <div>
                    <h3 className="font-display text-sm font-bold leading-snug text-[#0e0e0e] transition-colors group-hover:text-[#6d28d9] sm:text-[15px]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-neutral-600">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-neutral-100 pt-2.5">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenProject(project);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 transition-colors hover:text-[#6d28d9]"
                    >
                      Ver Detalhes
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      aria-label={`Abrir ${project.title} ao vivo`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#6d28d9] px-2.5 py-1 text-[10.5px] font-bold text-white transition-colors hover:bg-[#a855f7]"
                    >
                      {project.type === "video" ? "Assistir Vídeo" : project.type === "artwork" ? "Ver Arte" : "Demo ao Vivo"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filtered.length > 9 && (
          <div className="mt-8 flex flex-col items-center gap-2">
            <button
              id="portfolio-show-more-btn"
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-purple-600/20 transition-all hover:bg-[#a855f7] hover:shadow-lg"
            >
              <span>{showAll ? "Mostrar Menos" : "Mostrar Mais"}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
            <p className="text-[11px] text-neutral-500">
              Mostrando <strong className="text-neutral-800">{visible.length}</strong> de{" "}
              <strong className="text-neutral-800">{filtered.length}</strong> itens
            </p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-3 lg:grid-cols-4">
          {[
            ["Confiabilidade Empresarial", "Docker, CI/CD, SSL & Cloudflare Edge"],
            ["Velocidade Abaixo de 1s", "Lighthouse 95+ e shaders WebGL em 60fps"],
            ["Criação Sob Medida", "Zero templates genéricos; 100% código próprio"],
            ["Deploy Global", "Multi-moeda, localização e CDNs globais"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-neutral-200 bg-white p-3 shadow-2xs">
              <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#6d28d9]">{title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-neutral-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
