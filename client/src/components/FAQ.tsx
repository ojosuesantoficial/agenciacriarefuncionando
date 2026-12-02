import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS, whatsappLink } from "@/data/site";

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative scroll-mt-nav overflow-hidden border-t border-neutral-200/80 bg-white px-4 py-10 sm:px-6 sm:py-14 md:py-16 lg:px-8"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-50/50 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl">
        <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-purple-200/60 bg-purple-50 px-3 py-1 text-[10px] font-semibold text-[#6d28d9] sm:mb-2.5 sm:text-xs">
            <HelpCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Transparência Total</span>
          </div>
          <h2 className="font-display text-xl font-extrabold leading-snug tracking-tight text-[#0e0e0e] sm:text-2xl md:text-3xl lg:text-4xl">
            Perguntas <span className="text-gradient-purple">Frequentes</span>
          </h2>
          <p className="mt-2 max-w-lg text-xs text-neutral-600 sm:text-sm">
            Tudo o que você precisa saber sobre nosso modelo de colaboração, velocidade de entrega, segurança e garantias.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3">
          {FAQS.map((item) => {
            const isOpen = open === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? "border-[#6d28d9]/30 bg-purple-50/30 shadow-sm"
                    : "border-neutral-200/80 bg-white hover:border-neutral-300 hover:bg-neutral-50/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-3.5 text-left sm:p-4"
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-8 sm:w-8 ${
                        isOpen ? "bg-purple-100 text-[#6d28d9]" : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold leading-snug text-neutral-900 sm:text-sm md:text-base">
                      {item.question}
                    </span>
                  </div>
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200 sm:h-7 sm:w-7 ${
                      isOpen ? "rotate-180 bg-[#6d28d9] text-white" : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-3.5 pb-4 pl-12 text-[11.5px] leading-relaxed text-neutral-600 sm:px-4 sm:pl-14 sm:text-[13px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4 sm:flex-row sm:px-5">
          <p className="text-center text-[11px] text-neutral-600 sm:text-left sm:text-xs">
            Ficou com alguma dúvida específica sobre o seu projeto? Fale direto com a equipe.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6d28d9] px-4 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#a855f7]"
          >
            Tirar dúvida no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
