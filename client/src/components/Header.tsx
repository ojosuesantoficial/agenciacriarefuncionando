import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS, whatsappLink } from "@/data/site";

interface HeaderProps {
  isServicePage: boolean;
  siteLabel?: string;
  variant?: "sites" | "fotos";
  onNavigate: (sectionId: string) => void;
  onHome: () => void;
}

export default function Header({ isServicePage, siteLabel = "Agencia Criare", variant = "sites", onNavigate, onHome }: HeaderProps) {
  const [overHero, setOverHero] = useState(true);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isServicePage) {
      setOverHero(false);
      setActive("services");
      return;
    }

    const onScroll = () => {
      const hero = document.getElementById("hero-section");
      const limit = hero ? Math.max(120, hero.offsetHeight - 85) : 480;
      setOverHero(window.scrollY < limit);

      const probe = window.scrollY + 180;
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probe >= top) current = link.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isServicePage]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = !isServicePage && overHero;
  const navLinks = NAV_LINKS
    .filter((link) => link.id !== "studio")
    .map((link) => variant === "fotos" && link.id === "work" ? { ...link, id: "ai-photos-gallery", label: "Fotos IA", href: "#ai-photos-gallery" } : link);

  const handleNavigate = (id: string) => {
    setOpen(false);
    if (isServicePage) {
      onHome();
      window.setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return;
    }
    onNavigate(id);
  };

  return (
    <>
      <header
        id="main-navbar-header"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-center px-3 py-3 sm:px-6 sm:py-4 lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center xl:max-w-[1400px]">
          <nav
            id="floating-glass-navbar"
            className={`pointer-events-auto flex w-full items-center justify-between gap-5 rounded-full border py-2 pl-4 pr-4 transition-colors duration-200 sm:py-2.5 sm:pl-5 sm:pr-6 lg:pl-6 lg:pr-7 xl:gap-10 ${
              dark
                ? "border-white/15 bg-neutral-950/60 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                : "border-neutral-200/80 bg-white/85 shadow-[0_6px_24px_rgba(14,14,14,0.06)] backdrop-blur-xl"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <Logo
                theme={dark ? "dark" : "light"}
                onClick={() => {
                  setOpen(false);
                  if (isServicePage) onHome();
                  else window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
              <span className={`hidden w-[108px] shrink-0 whitespace-normal border-l pl-2.5 text-[9px] font-bold leading-tight tracking-wide sm:inline ${dark ? "border-white/20 text-white/80" : "border-neutral-200 text-neutral-600"}`}>
                {siteLabel}
              </span>
            </div>

            <div className="hidden items-center gap-1 lg:flex xl:gap-2">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <a
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate(link.id);
                    }}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-150 select-none xl:px-4 xl:text-[14px] ${
                      dark
                        ? isActive
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                        : isActive
                          ? "text-[#6d28d9]"
                          : "text-neutral-600 hover:text-[#0e0e0e]"
                    }`}
                  >
                    {isActive && (
                      <span
                        className={`absolute inset-0 -z-10 rounded-full border ${
                          dark
                            ? "border-white/20 bg-white/15"
                            : "border-purple-200/70 bg-purple-50/90"
                        }`}
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02] xl:inline-flex ${variant === "fotos" ? "bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.45)]" : "bg-gradient-to-r from-[#6d28d9] to-[#a855f7] shadow-brand"}`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <button
                id="mobile-nav-toggle-button"
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label="Abrir menu de navegação"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-150 sm:h-9 sm:w-9 lg:hidden ${
                  dark
                    ? "border border-white/25 bg-white/15 text-white hover:bg-white/25"
                    : "border border-neutral-200 bg-neutral-100 text-[#0e0e0e] hover:bg-neutral-200"
                }`}
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-neutral-950/70 backdrop-blur-sm transition-opacity duration-200 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-3 top-20 rounded-3xl border border-white/10 bg-neutral-950/95 p-4 shadow-2xl transition-all duration-200 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.id)}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-neutral-100 transition-colors hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-purple-400">
                    0{index + 1}
                  </span>
                  {link.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
              </button>
            ))}
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#a855f7] px-4 py-3 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
