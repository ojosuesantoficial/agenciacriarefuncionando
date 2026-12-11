import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  Link2,
  MessageCircle,
  Rocket,
  Search,
  Share2,
  Sparkles,
  Wrench,
} from "lucide-react";
import Contact from "@/components/Contact";
import AIStyleGallery from "@/components/AIStyleGallery";
import AIStyleLeadModal from "@/components/AIStyleLeadModal";
import ThreeDTypeModal from "@/components/ThreeDTypeModal";
import { PROJECTS, SERVICES, THREE_D_TYPES, whatsappLink, type Project, type Service, type ThreeDType } from "@/data/site";
import type { AIStyle } from "@/data/aiStyles";

interface ServiceDetailProps {
  service: Service;
  availableServices?: Service[];
  onBack: () => void;
  onOpenService: (service: Service) => void;
  onOpenProject: (project: Project) => void;
  presetToken?: string;
  presetKey?: number;
}

const PROCESS = [
  { step: "01", title: "Descoberta & Estratégia", text: "Entendemos o negócio, definimos escopo, arquitetura e cronograma.", icon: Search },
  { step: "02", title: "Design & Protótipo", text: "UI/UX no Figma, fluxos e protótipo navegável para aprovação.", icon: Layers },
  { step: "03", title: "Desenvolvimento", text: "Código próprio, integrações, animações e builds de staging.", icon: Wrench },
  { step: "04", title: "QA & Lançamento", text: "Auditoria de performance, deploy em CDN e entrega do código.", icon: Rocket },
];

export default function ServiceDetail({
  service,
  availableServices = SERVICES,
  onBack,
  onOpenService,
  onOpenProject,
  presetToken,
  presetKey,
}: ServiceDetailProps) {
  const [activeType, setActiveType] = useState<ThreeDType | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedAIStyle, setSelectedAIStyle] = useState<AIStyle | null>(null);
  const [styleSelectionKey, setStyleSelectionKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [service.id]);

  const index = availableServices.findIndex((item) => item.id === service.id);
  const prev = availableServices[(index - 1 + availableServices.length) % availableServices.length];
  const next = availableServices[(index + 1) % availableServices.length];

  const is3D = service.id === "srv-3d-sites";
  const isAIPhotos = service.id === "srv-ai-photos";
  const projects = useMemo(
    () => is3D ? PROJECTS : PROJECTS.filter((project) => project.category === service.title),
    [is3D, service.title],
  );
  const buildCards = is3D
    ? THREE_D_TYPES.map((type) => ({
      id: type.id,
      title: type.name,
      text: type.tagline,
      badge: type.estimatedDelivery,
      image: type.image,
      }))
    : service.subcategories.map((sub, subIndex) => ({
        id: `${service.id}-${subIndex}`,
        title: sub,
      text:
          subIndex % 2 === 0
            ? `Solução completa de ${sub.toLowerCase()} com design exclusivo, performance e SEO.`
            : `Projeto de ${sub.toLowerCase()} entregue com código-fonte, painel e suporte pós-lançamento.`,
      badge: "Sob medida",
      image: service.image,
      }));

  const openCard = (id: string) => {
    if (is3D) {
      const found = THREE_D_TYPES.find((type) => type.id === id) ?? null;
      setActiveType(found);
      return;
    }
    document.getElementById("service-inquiry-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToInquiry = () => {
    document.getElementById("service-inquiry-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const selectAIStyle = (style: AIStyle) => {
    setSelectedAIStyle(style);
    setStyleSelectionKey((current) => current + 1);
  };

  return (
    <div id="service-detail-page-container" className="min-h-screen bg-[#fbfbfe] pb-16 pt-24 text-[#0e0e0e] sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 shadow-2xs transition-all hover:border-[#6d28d9]/40 hover:text-[#6d28d9] sm:px-4 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Voltar a Todos os Serviços</span>
          </button>

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 sm:text-xs">
            <button type="button" onClick={onBack} className="hover:text-[#6d28d9]">
              Início
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <button type="button" onClick={onBack} className="hover:text-[#6d28d9]">
              Serviços
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="max-w-[180px] truncate font-semibold text-[#6d28d9] sm:max-w-none">{service.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href).catch(() => {});
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-[11px] font-medium text-neutral-600 hover:bg-neutral-200/80"
            >
              {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? "Copiado" : "Compartilhar"}
            </button>
            {availableServices.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenService(prev)}
                  className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-medium text-neutral-600 hover:text-[#6d28d9] sm:inline-flex"
                >
                  Anterior: {prev.title}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenService(next)}
                  className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-medium text-neutral-600 hover:text-[#6d28d9] sm:inline-flex"
                >
                  Próximo: {next.title}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Hero */}
        <div className="mt-7 max-w-4xl">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 overflow-x-auto rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[11px] font-semibold text-[#6d28d9] no-scrollbar">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#a855f7]" />
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider">{service.title}</span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#6d28d9]" />
            <span className="shrink-0 font-medium text-neutral-500">{service.category}</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0e0e0e] xs:text-4xl sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-lg">
            {service.longDescription}
          </p>

          <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-200 bg-purple-50/90 px-3.5 py-1.5 text-[11px] text-neutral-700">
            <span className="text-[10.5px] font-bold uppercase tracking-wide text-[#6d28d9]">Disponível em</span>
            <span className="text-neutral-300">•</span>
            <span className="font-semibold text-neutral-900">Código Sob Medida</span>
            <span className="text-neutral-300">•</span>
            <span className="font-semibold text-neutral-900">Shopify</span>
            <span className="text-neutral-300">•</span>
            <span className="font-semibold text-neutral-900">WordPress &amp; WooCommerce</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToInquiry}
              className="inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-6 py-3 text-xs font-semibold text-white shadow-md shadow-purple-600/20 transition-all hover:bg-[#a855f7] sm:text-sm"
            >
              Começar Seu Projeto
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#service-portfolio-showcase-section"
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-5 py-3 text-xs font-semibold text-[#6d28d9] shadow-2xs transition-all hover:bg-purple-100/70 sm:text-sm"
            >
              <Box className="h-4 w-4" />
              Ver Vitrine
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* What we build */}
        <div id="website-types-section" className="mt-14 sm:mt-20">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6d28d9]">
              <Box className="h-3.5 w-3.5 text-[#a855f7]" />
              <span>O Que Construímos</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0e0e0e] sm:text-4xl">
              {is3D ? "Três Tipos Distintos de Sites Interativos" : `Especializações em ${service.title}`}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {is3D
                ? "Projetamos três categorias especializadas de sites imersivos, adaptadas ao produto e à visão da sua marca. Explore cada modelo abaixo para ver as especificações completas:"
                : "Escolha o formato que melhor se encaixa no seu momento. Cada especialização tem escopo, prazo e entregáveis próprios — clique para ver detalhes e solicitar orçamento:"}
            </p>
          </div>

          <div className={`mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 ${buildCards.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {buildCards.map((card, cardIndex) => (
              <button
                key={card.id}
                type="button"
                onClick={() => openCard(card.id)}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200/90 bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#6d28d9]/50 hover:shadow-sm sm:rounded-2xl sm:p-3.5"
              >
                <div className="relative mb-3 aspect-[16/7] overflow-hidden rounded-lg bg-neutral-100 sm:rounded-xl">
                  <img src={card.image} alt={`Prévia de ${card.title}`} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/45 to-transparent" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md border border-purple-100 bg-purple-50 text-[10px] font-bold text-[#6d28d9] sm:h-5.5 sm:w-5.5 sm:rounded-lg sm:text-[11px]">
                      0{cardIndex + 1}
                    </span>
                    <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[9px] font-bold text-neutral-500 sm:text-[10px]">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xs font-bold leading-tight text-[#0e0e0e] transition-colors group-hover:text-[#6d28d9] sm:text-[13px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-500">{card.text}</p>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-neutral-100 pt-2 text-[11px] font-semibold text-[#6d28d9]">
                  <span>Explorar Detalhes</span>
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-50 transition-colors group-hover:bg-[#6d28d9] group-hover:text-white">
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {!isAIPhotos && (
          <>
        {/* Included */}
        <div className="mt-10 rounded-xl border border-neutral-200/90 bg-white p-4 shadow-2xs sm:mt-14 sm:rounded-2xl sm:p-6">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-purple-100 bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-[11px]">
              <Check className="h-3 w-3 text-[#a855f7]" />
              <span>O Que Está Incluído</span>
            </div>
            <h2 className="font-display text-lg font-bold tracking-tight text-[#0e0e0e] sm:text-xl md:text-2xl">
              O que o serviço de {service.title} inclui
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-500 sm:text-[13px]">
              Entregáveis centrais e capacidades fornecidas em todos os nossos projetos de {service.title.toLowerCase()}:
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-4">
            {service.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg border border-neutral-200/70 bg-[#fbfbfe] p-2.5 transition-all hover:border-[#6d28d9]/30 hover:bg-white sm:rounded-xl"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-purple-100/60 bg-purple-50 text-[#6d28d9] shadow-2xs sm:h-8 sm:w-8">
                  <Check className="h-3.5 w-3.5 text-[#6d28d9]" />
                </div>
                <span className="break-words font-display text-xs font-semibold leading-snug text-[#0e0e0e] sm:text-[13px]">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-neutral-100 pt-3 text-[11px] text-neutral-500">
            <span className="font-semibold text-neutral-700">Prazo:</span> {service.timeline}
            <span className="text-neutral-300">•</span>
            <span className="font-semibold text-neutral-700">Código-fonte:</span> 100% seu na entrega
            <span className="text-neutral-300">•</span>
            <span className="font-semibold text-neutral-700">Garantia:</span> 30 dias pós-lançamento
          </div>
        </div>

        {/* Process */}
        <div className="mt-8">
          <div className="mb-3 max-w-2xl">
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-purple-100 bg-purple-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9]">
              <Rocket className="h-3 w-3 text-[#a855f7]" />
              <span>Fluxo Passo a Passo</span>
            </div>
            <h2 className="font-display text-sm font-bold tracking-tight text-[#0e0e0e] sm:text-base md:text-lg">
              Nosso Processo de Entrega em 4 Fases
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-4">
            {PROCESS.map((phase) => (
              <div
                key={phase.step}
                className="flex flex-col justify-between rounded-lg border border-neutral-200/80 bg-white p-2.5 shadow-2xs transition-all hover:border-[#6d28d9]/30 sm:rounded-xl"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="rounded border border-purple-100 bg-purple-50 px-1.5 py-0.2 font-display text-[10px] font-extrabold text-[#6d28d9] sm:text-[11px]">
                    {phase.step}
                  </span>
                  <div className="flex h-4 w-4 items-center justify-center rounded bg-purple-50 text-[#6d28d9] sm:h-5 sm:w-5">
                    <phase.icon className="h-2.5 w-2.5 text-[#6d28d9]" />
                  </div>
                </div>
                <h4 className="mb-0.5 font-display text-[11px] font-bold leading-tight text-[#0e0e0e] sm:text-xs">
                  {phase.title}
                </h4>
                <p className="text-[10px] leading-snug text-neutral-500">{phase.text}</p>
              </div>
            ))}
          </div>
        </div>
          </>
        )}

        {/* Showcase */}
        <div id="service-portfolio-showcase-section" className="mt-14 scroll-mt-28 sm:mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6d28d9]">
                <Box className="h-3.5 w-3.5 text-[#a855f7]" />
                <span>{isAIPhotos ? "Escolha seu estilo" : `${service.title} • Vitrine`}</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0e0e0e] sm:text-4xl">
                {isAIPhotos ? "Escolha o estilo da sua próxima foto" : `Vitrine de ${service.title}`}
              </h2>
              <p className="mt-2 max-w-2xl text-xs text-neutral-600 sm:text-sm">
                {isAIPhotos
                  ? "Explore os 141 estilos disponíveis, veja o resultado de cada proposta e envie sua escolha junto com o pedido de orçamento."
                  : `Explore implementações reais de clientes em ${service.title.toLowerCase()}:`}
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#6d28d9] shadow-2xs">
              {isAIPhotos ? "141 estilos" : `${projects.length} de ${projects.length} Projetos`}
            </span>
          </div>

          {isAIPhotos ? (
            <AIStyleGallery onSelectStyle={selectAIStyle} />
          ) : projects.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-neutral-300 bg-white/70 p-8 text-center">
              <p className="text-sm font-semibold text-neutral-700">
                Estamos preparando os próximos projetos desta disciplina.
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Fale com a equipe para ver estudos de caso e referências deste serviço.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Pedir referências
              </a>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all hover:-translate-y-1 hover:border-[#6d28d9]/40 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-neutral-100">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md">
                      {project.subcategory}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-display text-sm font-bold leading-snug text-[#0e0e0e] group-hover:text-[#6d28d9]">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-600">
                      {project.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-2.5">
                      <span className="text-[11px] font-semibold text-neutral-600 group-hover:text-[#6d28d9]">
                        Ver Detalhes
                      </span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full bg-[#6d28d9] px-2.5 py-1 text-[10.5px] font-bold text-white hover:bg-[#a855f7]"
                      >
                        Demo ao Vivo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div id="service-inquiry-section" className="mt-12 scroll-mt-28 rounded-3xl border border-neutral-200 bg-white p-2 sm:mt-16 sm:p-3">
          <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 px-3 pb-3 pt-2">
            <Link2 className="h-4 w-4 text-[#6d28d9]" />
            <span className="text-xs font-bold text-neutral-900">
              Solicitar orçamento para {service.title}
            </span>
            <span className="rounded-full border border-purple-100 bg-purple-50 px-2 py-0.5 text-[10px] font-semibold text-[#6d28d9]">
              Resposta em 2–4h
            </span>
          </div>
          <Contact
            presetService={service.title}
            presetToken={presetToken}
            presetKey={(presetKey ?? 0) + styleSelectionKey}
            presetStyle={selectedAIStyle?.name}
          />
        </div>
      </div>

      <ThreeDTypeModal
        type={activeType}
        onClose={() => setActiveType(null)}
        onRequest={scrollToInquiry}
      />
      <AIStyleLeadModal style={selectedAIStyle} onClose={() => setSelectedAIStyle(null)} />
    </div>
  );
}
