import { ArrowUp, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { BRAND, whatsappLink } from "@/data/site";

const SOCIALS = [
  { label: "TikTok", icon: Music2, href: "https://www.tiktok.com/" },
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/" },
  { label: "WhatsApp", icon: MessageCircle, href: whatsappLink() },
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-neutral-950 px-4 pb-6 pt-10 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="relative mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo theme="dark" />
            <p className="mt-4 max-w-sm text-[11.5px] leading-relaxed text-neutral-400">
              Estúdio independente de engenharia digital e criação, parceiro de marcas ambiciosas no mundo inteiro.
            </p>
            <a
              href="#referral"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-purple-300 underline decoration-purple-400/50 underline-offset-4 hover:text-white"
            >
              Indique um cliente e ganhe 20% de comissão em cada projeto
            </a>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} da Agencia Criare`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 transition-colors hover:border-purple-400/40 hover:text-white"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                Novos negócios &amp; parcerias
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white hover:text-purple-300"
              >
                <Mail className="h-3.5 w-3.5 text-purple-400" />
                {BRAND.email}
              </a>
              <a
                href="#contact"
                className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[10.5px] font-semibold text-neutral-200 hover:border-purple-400/40 hover:text-white"
              >
                Começar um Projeto
              </a>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Presença global</p>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-300">
                <MapPin className="h-3.5 w-3.5 text-purple-400" />
                Brasil — Sede de Engenharia
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-neutral-300">
                <MapPin className="h-3.5 w-3.5 text-purple-400" />
                Global — Parcerias Internacionais
              </p>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Linha direta</p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-white hover:text-purple-300"
              >
                <Phone className="h-3.5 w-3.5 text-purple-400" />
                {BRAND.phoneDisplay}
              </a>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-neutral-400">
                <Clock className="h-3.5 w-3.5 text-purple-400" />
                Seg – Dom · Fusos globais
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
          <p className="text-center text-[10.5px] text-neutral-500 sm:text-left">
            © 2026 {BRAND.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-neutral-400 hover:text-white"
            >
              <ArrowUp className="h-3 w-3" />
              Voltar ao topo
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <MessageCircle className="h-3 w-3" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
