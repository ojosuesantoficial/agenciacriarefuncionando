import {
  ArrowRight,
  Box,
  Camera,
  Clapperboard,
  Cloud,
  CreditCard,
  Film,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { MILESTONES, type Service } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";

const ICONS: Record<string, typeof Globe> = {
  Globe,
  Box,
  ShoppingBag,
  Palette,
  Film,
  Cloud,
  ShieldCheck,
};

interface ServicesProps {
  services: Service[];
  variant?: "sites" | "fotos";
  onOpenService: (service: Service) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export default function Services({ services, variant = "sites", onOpenService, onRequestQuote }: ServicesProps) {
  const reveal = useReveal<HTMLDivElement>();
  const isFotos = variant === "fotos";

  return (
    <section
      id="services"
      className="relative scroll-mt-nav overflow-x-clip bg-[#fbfbfe] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="mb-6 flex flex-col items-center text-center sm:mb-10">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[10px] font-semibold text-[#6d28d9] sm:mb-3 sm:text-xs">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>{isFotos ? "Fotos & Vídeos de Alta Conversão" : "Sites 3D Motion"}</span>
          </div>
          <h2 className="max-w-3xl font-display text-2xl font-extrabold leading-[1.2] tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl sm:leading-tight md:text-5xl">
            Veja Nossos Serviços
          </h2>
          <p className="mt-2 max-w-3xl text-xs text-neutral-600 sm:mt-4 sm:text-base lg:text-lg">
            {isFotos ? "Fotos Ultrarealistas IA & Vídeos 3D Motion para destacar sua marca." : "Criamos Sites 3D Motion imersivos para seu negócio vender mais."}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.id === "srv-ai-photos" ? Camera : service.id === "srv-3d-videos" ? Clapperboard : ICONS[service.icon] ?? Globe;
            const iconBoxClass = isFotos
              ? service.id === "srv-ai-photos"
                ? "bg-[#3d78a8] shadow-[0_8px_20px_rgba(61,120,168,0.3)]"
                : "bg-[#315f8d] shadow-[0_8px_20px_rgba(49,95,141,0.3)]"
              : "bg-gradient-to-tr from-[#6d28d9] to-[#a855f7] shadow-md shadow-purple-600/25";
            const displayTitle = service.id === "srv-3d-sites"
              ? "Sites 3D Motion"
              : service.id === "srv-ai-photos"
                ? "Fotos Ultrarealistas IA"
                : service.id === "srv-3d-videos"
                  ? "Vídeos 3D Motion"
                  : service.title;
            return (
              <div
                key={service.id}
                ref={reveal}
                id={`service-card-${service.id}`}
                onClick={() => onOpenService(service)}
                className="reveal group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#6d28d9]/50 hover:shadow-[0_16px_36px_rgba(109,40,217,0.08)] sm:rounded-2xl"
              >
                <div className="p-3 sm:p-4">
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition-transform group-hover:scale-105 sm:h-11 sm:w-11 ${iconBoxClass}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="mb-0.5 flex items-center gap-1.5">
                          <span className="rounded border border-purple-100 bg-purple-50 px-1.5 py-0.5 font-mono text-[9px] font-black text-[#6d28d9] sm:text-[10px]">
                            #{service.number}
                          </span>
                          <span className="truncate text-[8.5px] font-bold uppercase tracking-wider text-neutral-400 sm:text-[9.5px]">
                            {service.category}
                          </span>
                        </div>
                        <h3 className="truncate font-display text-xs font-bold text-[#0e0e0e] transition-colors group-hover:text-[#6d28d9] sm:text-sm">
                          {displayTitle}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="line-clamp-2 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px]">
                    {service.description}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-1">
                    {service.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-purple-100/90 bg-purple-50/90 px-1.5 py-0.5 text-[8.5px] font-semibold text-[#6d28d9] sm:text-[9.5px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 border-t border-neutral-100 pt-2">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-neutral-700 sm:text-[10px]">
                        <Layers className="h-3 w-3 text-[#6d28d9]" />
                        <span>Especializações</span>
                      </span>
                      <span className="rounded-full border border-purple-100 bg-purple-50 px-2 py-0.5 font-mono text-[9px] font-bold text-[#6d28d9]">
                        {service.subcategories.length} inclusas
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {service.subcategories.map((sub) => (
                        <span
                          key={sub}
                          className="flex min-w-0 items-center gap-1 rounded-md border border-neutral-200/80 bg-neutral-50 px-1.5 py-1 text-[9px] font-medium text-neutral-700 shadow-2xs transition-all hover:border-purple-200 hover:bg-purple-50 hover:text-[#6d28d9] sm:rounded-lg sm:text-[10px]"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6d28d9]/50" />
                          <span className="truncate">{sub}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-neutral-100 bg-neutral-50/70 px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                  <div className="flex items-center gap-1 py-0.5 text-[10px] font-semibold text-neutral-600 transition-colors group-hover:text-[#6d28d9] sm:text-[11px]">
                    <ArrowRight className="h-3 w-3 text-neutral-400 group-hover:text-[#6d28d9]" />
                    <span>Detalhes do Serviço</span>
                  </div>
                  <button
                    id={`btn-request-${service.id}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onRequestQuote(displayTitle);
                    }}
                    className="z-10 inline-flex items-center gap-1 rounded-lg bg-[#6d28d9] px-2 py-0.5 text-[10px] font-semibold text-white shadow-xs transition-all hover:bg-[#a855f7] sm:px-2.5 sm:py-1 sm:text-[11px]"
                  >
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment milestones */}
        <div className="mt-6 rounded-xl border border-neutral-200/90 bg-white p-4 sm:mt-10 sm:rounded-2xl sm:p-5">
          <div className="mb-3.5 flex flex-col justify-between gap-3 border-b border-neutral-100 pb-3.5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 shrink-0 text-[#6d28d9]" />
              <span className="font-display text-xs font-bold text-[#0e0e0e] sm:text-sm">
                Marcos de Pagamento Transparentes em 3 Etapas
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 sm:text-xs">
              Pagamentos globais e no Brasil via{" "}
              <strong className="font-semibold text-[#0e0e0e]">Pix</strong>, transferência bancária, Wise, Payoneer, cartão e USDT
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2.5 tabular-nums sm:grid-cols-3 sm:gap-4">
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.stage}
                className="rounded-xl border border-neutral-200/70 bg-neutral-50/80 p-3"
              >
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-semibold text-neutral-500">{milestone.stage}</span>
                  <span className="font-display text-base font-extrabold text-[#6d28d9] sm:text-lg">
                    {milestone.percent}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-neutral-600">{milestone.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
