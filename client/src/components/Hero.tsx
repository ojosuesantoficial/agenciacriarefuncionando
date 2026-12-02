import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Camera,
  Clapperboard,
  Cloud,
  Film,
  Globe,
  LayoutGrid,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SERVICES, whatsappLink } from "@/data/site";

const SERVICE_ICONS: Record<string, { icon: typeof Globe; color: string; bg: string }> = {
  "srv-3d-sites": { icon: Box, color: "text-violet-400", bg: "bg-violet-500/15 border-violet-400/30" },
  "srv-ai-photos": { icon: Sparkles, color: "text-pink-400", bg: "bg-pink-500/15 border-pink-400/30" },
  "srv-3d-videos": { icon: Film, color: "text-amber-400", bg: "bg-amber-500/15 border-amber-400/30" },
  "srv-meta-ads": { icon: Palette, color: "text-sky-400", bg: "bg-sky-500/15 border-sky-400/30" },
  "srv-1": { icon: Globe, color: "text-sky-400", bg: "bg-sky-500/15 border-sky-400/30" },
  "srv-2": { icon: Box, color: "text-violet-400", bg: "bg-violet-500/15 border-violet-400/30" },
  "srv-3": { icon: ShoppingBag, color: "text-emerald-400", bg: "bg-emerald-500/15 border-emerald-400/30" },
  "srv-4": { icon: Palette, color: "text-pink-400", bg: "bg-pink-500/15 border-pink-400/30" },
  "srv-5": { icon: Film, color: "text-amber-400", bg: "bg-amber-500/15 border-amber-400/30" },
  "srv-6": { icon: Cloud, color: "text-cyan-400", bg: "bg-cyan-500/15 border-cyan-400/30" },
  "srv-7": { icon: ShieldCheck, color: "text-teal-400", bg: "bg-teal-500/15 border-teal-400/30" },
};

const SHORT_NAMES: Record<string, string> = {
  "srv-3d-sites": "3D Web",
  "srv-ai-photos": "Fotos IA",
  "srv-3d-videos": "3D Vídeo",
  "srv-meta-ads": "Meta Ads",
  "srv-1": "Web",
  "srv-2": "3D Web",
  "srv-3": "E-Com",
  "srv-4": "Design",
  "srv-5": "3D Vídeo",
  "srv-6": "Cloud",
  "srv-7": "Suporte",
};

const DEFAULT_SERVICE_META = { icon: Sparkles, color: "text-purple-300", bg: "bg-purple-500/15 border-purple-400/30" };

const serviceMeta = (id: string, isFotos: boolean) => {
  if (!isFotos) return SERVICE_ICONS[id] ?? DEFAULT_SERVICE_META;
  return id === "srv-ai-photos"
    ? { icon: Camera, color: "text-[#b9dcf5]", bg: "bg-[#315f8d]/90 border-[#8bb9d8]/70" }
    : { icon: Clapperboard, color: "text-[#d3eafb]", bg: "bg-[#264f78]/90 border-[#79a8ce]/70" };
};

const HIGHLIGHTS = [
  { title: "Nota Lighthouse 95+", text: "Core Web Vitals ultrarrápidos" },
  { title: "60 FPS de Renderização", text: "WebGL acelerado por GPU" },
  { title: "Segurança Empresarial", text: "Proteção de dados & SSL" },
  { title: "100% no Prazo", text: "Sprints com marcos rigorosos" },
];

interface HeroProps {
  onStartProject: () => void;
  onViewPortfolio: () => void;
  variant?: "sites" | "fotos";
}

export default function Hero({ onStartProject, onViewPortfolio, variant = "sites" }: HeroProps) {
  const isFotos = variant === "fotos";
  const scrollToService = (id: string) => {
    const el = document.getElementById(`service-card-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="hero-section"
      className="relative flex min-h-[100svh] w-full select-none flex-col justify-start overflow-hidden bg-neutral-950 px-3 pb-2 pt-23 text-white xs:pt-25 sm:justify-between sm:px-6 sm:pb-5 sm:pt-24 lg:h-screen lg:min-h-[100vh] lg:px-8 lg:pb-3 lg:pt-20"
    >
      <div id="hero" className="pointer-events-none absolute left-0 top-0 h-0 w-0" />

      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-90"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/media/usman-hero-original.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-neutral-950/18" />
        <div className={isFotos ? "absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(14,116,214,0.35)_0%,rgba(7,35,70,0.42)_45%,rgba(5,12,24,0.62)_100%)]" : "absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(58,16,94,0.32)_0%,rgba(7,16,33,0.38)_45%,rgba(5,5,5,0.58)_100%)]"} />
        <div className="absolute inset-0 grid-lines opacity-35" />
        <div className={`animate-float-slow absolute -right-40 top-[-10%] h-[620px] w-[620px] rounded-full blur-[130px] ${isFotos ? "bg-blue-500/25" : "bg-[#a855f7]/25"}`} />
        <div className={`animate-float-slow absolute -left-32 top-1/3 h-[520px] w-[520px] rounded-full blur-[140px] [animation-delay:-3s] ${isFotos ? "bg-sky-600/30" : "bg-[#6d28d9]/30"}`} />
        <div className={`absolute bottom-[-20%] left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full blur-[150px] ${isFotos ? "bg-blue-400/15" : "bg-[#a855f7]/15"}`} />
        <svg className="absolute inset-0 h-full w-full opacity-[0.5]" preserveAspectRatio="none" viewBox="0 0 1440 900">
          <defs>
            <linearGradient id="hero-ribbon" x1="0" x2="1">
              <stop offset="0%" stopColor={isFotos ? "#60a5fa" : "#a855f7"} stopOpacity="0" />
              <stop offset="45%" stopColor={isFotos ? "#93c5fd" : "#c084fc"} stopOpacity="0.55" />
              <stop offset="100%" stopColor={isFotos ? "#2563eb" : "#6d28d9"} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-100 640 C 320 430, 640 760, 1000 520 S 1500 300, 1600 360" fill="none" stroke="url(#hero-ribbon)" strokeWidth="1.4" />
          <path d="M-100 700 C 360 520, 700 820, 1060 600 S 1480 420, 1600 460" fill="none" stroke="url(#hero-ribbon)" strokeWidth="1" opacity="0.7" />
          <path d="M-100 560 C 300 360, 660 660, 980 440 S 1460 200, 1600 260" fill="none" stroke="url(#hero-ribbon)" strokeWidth="0.8" opacity="0.45" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/10 to-neutral-950/25" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start py-1.5 xs:py-2 sm:justify-between sm:py-4 md:py-6 xl:max-w-[1440px] 2xl:max-w-[1500px]">
        <div className="mt-1.5 flex w-full max-w-2xl flex-col items-center text-center xs:mt-2 sm:my-auto sm:pt-1 md:pt-3 lg:my-auto lg:max-w-4xl lg:items-start lg:text-left xl:max-w-5xl">
          <div className="mb-5 xs:mb-6 sm:mb-3.5 md:mb-5 lg:mb-5 lg:self-start">
            <div
              id="hero-status-pill"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-medium text-neutral-200 shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all xs:gap-3 xs:px-5 xs:text-[13px] sm:py-2 lg:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
                <span className={`relative inline-flex h-2 w-2 rounded-full ${isFotos ? "bg-blue-400" : "bg-[#a855f7]"}`} />
              </span>
              <span className="font-semibold tracking-wide text-white">Agencia Criare / {isFotos ? "Fotos IA" : "Sites"}</span>
              <span className="text-white/40">•</span>
              <span className={`font-medium ${isFotos ? "text-blue-300" : "text-purple-300"}`}>Estúdio Digital &amp; Criativo</span>
            </div>
          </div>

          <h1
            id="hero-main-heading"
            className="max-w-xl text-center font-display text-2xl font-extrabold leading-[1.22] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] xs:text-3xl xs:leading-[1.2] sm:text-4xl sm:leading-[1.16] lg:max-w-4xl lg:text-left lg:text-[40px] xl:max-w-5xl xl:text-[50px] 2xl:text-[54px]"
          >
            {isFotos ? "Fotos que valorizam sua marca" : "Transformando idéias"}
          </h1>

          <p
            id="hero-subheading-text"
            className="mt-5 max-w-lg px-1 text-center text-xs font-normal leading-relaxed text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] xs:mt-6 xs:px-0 xs:text-sm sm:mt-3.5 sm:max-w-xl sm:text-base md:mt-4.5 lg:mt-5 lg:max-w-4xl lg:text-left lg:text-[16px] xl:max-w-5xl xl:text-[17px]"
          >
            {isFotos ? "Fotos Ultrarealistas IA & Vídeos 3D Motion para sua comunicação." : "Sites 3D Motion para transformar sua marca em uma experiência digital memorável."}
          </p>

          <div
            id="hero-cta-button-group"
            className="mt-6 flex w-full flex-row items-center justify-center gap-2.5 xs:mt-7 xs:gap-3.5 sm:mt-4.5 sm:gap-4 md:mt-6 lg:mt-7 lg:justify-start"
          >
            <button
              id="hero-btn-start-project"
              onClick={onStartProject}
              className={`group relative flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] xs:gap-2.5 xs:text-base sm:flex-initial sm:px-6 ${isFotos ? "bg-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.5)] hover:bg-blue-700 hover:shadow-[0_12px_32px_rgba(37,99,235,0.65)]" : "bg-gradient-to-r from-[#6d28d9] via-[#0065ea] to-[#a855f7] shadow-[0_8px_24px_rgba(109,40,217,0.5)] hover:shadow-[0_12px_32px_rgba(168,85,247,0.7)]"}`}
            >
              <Sparkles className={`h-3.5 w-3.5 shrink-0 xs:h-4 xs:w-4 ${isFotos ? "text-blue-100" : "text-purple-200"}`} />
              <span className="whitespace-nowrap tracking-wide">Começar Projeto</span>
              <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1 xs:inline xs:h-4 xs:w-4" />
            </button>
            <button
              id="hero-btn-view-portfolio"
              onClick={onViewPortfolio}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/30 bg-black/60 px-5 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-black/80 active:scale-[0.98] xs:gap-2.5 xs:text-base sm:flex-initial sm:px-6"
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-purple-300 xs:h-4 xs:w-4" />
              <span className="whitespace-nowrap">{isFotos ? "Ver Fotos IA" : "Ver Portfólio"}</span>
            </button>
          </div>

          <p
            id="hero-partner-commission-line"
            className="mt-5 max-w-xl px-2 text-center text-xs font-medium leading-relaxed text-neutral-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] xs:mt-6 sm:mt-4 sm:text-[13px] md:mt-5 md:text-sm lg:hidden"
          >
            Indique um cliente e ganhe{" "}
            <span className="font-bold text-purple-300">20% de comissão em cada projeto</span>
            <span aria-hidden="true" className="mx-1.5 text-white/40">·</span>
            <a
              href="#referral"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("referral")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-xs font-semibold text-white underline decoration-purple-400/70 underline-offset-4 transition-colors hover:text-purple-300"
            >
              Entrar no Programa
              <ArrowRight className="h-3 w-3 shrink-0" />
            </a>
          </p>

          <div
            id="hero-disciplines-card"
            className="mt-6 flex w-full justify-center xs:mt-7 sm:mt-4 md:mt-6 lg:mt-4 lg:justify-start"
          >
            <div className="relative hidden items-center gap-2 rounded-full border border-white/20 bg-black/75 px-3 py-2 shadow-xl backdrop-blur-xl xl:gap-2.5 xl:px-4 lg:flex">
              <div className="pointer-events-none absolute left-1/2 top-0 h-0.5 w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#a855f7]/70 to-transparent" />
              {SERVICES.filter((service) => isFotos ? ["srv-ai-photos", "srv-3d-videos"].includes(service.id) : service.id === "srv-3d-sites").map((service) => {
                const meta = serviceMeta(service.id, isFotos);
                const Icon = meta.icon;
                return (
                  <a
                    key={service.id}
                    href={`#service-card-${service.id}`}
                    title={service.title}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToService(service.id);
                    }}
                    className="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 shadow-2xs transition-all duration-150 hover:scale-[1.02] hover:border-purple-400/50 hover:bg-white/[0.12] active:scale-[0.98] xl:px-4"
                  >
                      <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${meta.bg}`}>
                      <Icon className={`h-4 w-4 ${meta.color}`} />
                    </div>
                      <span className="whitespace-nowrap text-sm font-bold text-white transition-colors group-hover:text-purple-300">
                      {SHORT_NAMES[service.id]}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="relative mb-4 w-full max-w-2xl overflow-hidden rounded-xl border border-white/20 bg-black/70 p-2.5 shadow-lg backdrop-blur-xl xs:mb-5 xs:p-3 sm:mb-0 sm:p-2.5 md:p-3 lg:hidden">
              <div className="pointer-events-none absolute left-1/2 top-0 h-0.5 w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#a855f7]/60 to-transparent" />
              <div className="mb-2.5 flex items-center justify-center gap-1.5 xs:gap-2 xs:mb-3 sm:mb-2 md:gap-2.5">
                {SERVICES.filter((service) => isFotos ? ["srv-ai-photos", "srv-3d-videos"].includes(service.id) : service.id === "srv-3d-sites").slice(0, 1).map((service) => {
                  const meta = serviceMeta(service.id, isFotos);
                  const Icon = meta.icon;
                  return (
                    <a
                      key={service.id}
                      href={`#service-card-${service.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToService(service.id);
                      }}
                      className="group flex flex-1 basis-auto items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5 transition-all hover:border-purple-400/50 hover:bg-white/[0.12] sm:gap-1.5 sm:px-2.5"
                    >
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border sm:h-5 sm:w-5 ${meta.bg}`}>
                        <Icon className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${meta.color}`} />
                      </div>
                      <span className="whitespace-nowrap text-[10px] font-bold text-white group-hover:text-purple-300 xs:text-[11px] sm:text-xs">
                        {SHORT_NAMES[service.id]}
                      </span>
                    </a>
                  );
                })}
              </div>
              <div className="mx-auto flex max-w-md items-center justify-center gap-1.5 xs:gap-2 sm:max-w-lg">
                {SERVICES.filter((service) => isFotos ? ["srv-ai-photos", "srv-3d-videos"].includes(service.id) : service.id === "srv-3d-sites").slice(1).map((service) => {
                  const meta = serviceMeta(service.id, isFotos);
                  const Icon = meta.icon;
                  return (
                    <a
                      key={service.id}
                      href={`#service-card-${service.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToService(service.id);
                      }}
                      className="group flex flex-1 basis-auto items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.04] px-1.5 py-1 transition-all hover:border-purple-400/50 hover:bg-white/[0.12] sm:gap-1.5 sm:px-2.5 sm:py-1.5"
                    >
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border sm:h-5 sm:w-5 ${meta.bg}`}>
                        <Icon className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${meta.color}`} />
                      </div>
                      <span className="whitespace-nowrap text-[10px] font-bold text-white group-hover:text-purple-300 xs:text-[11px] sm:text-xs">
                        {SHORT_NAMES[service.id]}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Metrics bar */}
        <div
          id="hero-metrics-bar-desktop"
          className="mt-auto hidden w-full grid-cols-12 items-center gap-4 border-t border-white/20 pb-1 pt-5 lg:grid xl:gap-8"
        >
          <div className="col-span-3 flex flex-col items-center">
            <span className="font-display text-2xl font-extrabold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl lg:text-[36px]">75+</span>
            <span className="mt-1 text-xs font-medium text-neutral-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] lg:text-sm">Projetos Entregues</span>
          </div>
          <div className="col-span-3 flex flex-col items-center border-l border-white/20">
            <span className="font-display text-2xl font-extrabold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl lg:text-[36px]">100%</span>
            <span className="mt-1 text-xs font-medium text-neutral-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] lg:text-sm">No Prazo (SLA)</span>
          </div>
          <div className="col-span-3 flex flex-col items-center border-l border-white/20">
            <span className="flex items-center gap-1 font-display text-2xl font-extrabold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl lg:text-[32px]">
              4.8 <span className="text-lg text-amber-400">★</span>
            </span>
            <span className="mt-1 text-xs font-medium text-neutral-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] lg:text-sm">Avaliação de Clientes</span>
          </div>
          <a
            href="#referral"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("referral")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="col-span-3 flex flex-col items-center border-l border-white/20 transition-transform hover:scale-[1.02]"
          >
            <span className={`flex items-center gap-1 font-display text-2xl font-extrabold drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl lg:text-[32px] ${isFotos ? "text-blue-400" : "text-[#c084fc]"}`}>
              20% <ArrowUpRight className="h-5 w-5" />
            </span>
            <span className="mt-1 text-xs font-medium text-neutral-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] lg:text-sm">Comissão por Projeto</span>
          </a>
        </div>

        {/* Mobile metrics */}
        <div className="mt-5 grid grid-cols-2 gap-2 xs:mt-6 lg:hidden">
          {[
            ["75+", "Projetos Entregues"],
            ["100%", "No Prazo"],
            ["4.8 ★", "Avaliação"],
            ["20%", "Comissão"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5 backdrop-blur-md">
              <span className="font-display text-lg font-extrabold text-white">{value}</span>
              <span className="text-[10px] font-medium text-neutral-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Highlight strip */}
      <div className="relative z-10 mx-auto mt-4 hidden w-full max-w-7xl grid-cols-4 gap-2 border-t border-white/10 pt-4 sm:grid xl:max-w-[1400px]">
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="flex items-center gap-2 rounded-lg px-2 py-1">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isFotos ? "bg-blue-400" : "bg-[#a855f7]"}`} />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-white lg:text-xs">{item.title}</p>
              <p className="truncate text-[10px] text-neutral-400">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
