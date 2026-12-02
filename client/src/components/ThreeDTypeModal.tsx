import { useEffect } from "react";
import { ArrowRight, Check, Clock3, Layers3, MessageCircle, Sparkles, X } from "lucide-react";
import { WHATSAPP_MESSAGE, whatsappLink, type ThreeDType } from "@/data/site";

interface ThreeDTypeModalProps {
  type: ThreeDType | null;
  onClose: () => void;
  onRequest: () => void;
}

export default function ThreeDTypeModal({ type, onClose, onRequest }: ThreeDTypeModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-neutral-950/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={type.name}
    >
      <div
        className="relative max-h-[93vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-[#fbfbfe] shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950/70 text-white backdrop-blur-md hover:bg-neutral-950"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="relative min-h-[220px] overflow-hidden bg-neutral-950 lg:min-h-full">
            <img src={type.image} alt={type.name} className="h-full w-full object-cover object-top opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-neutral-950/20 lg:bg-gradient-to-r lg:from-neutral-950/20 lg:via-neutral-950/40 lg:to-neutral-950/80" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                Site 3D Interativo
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {type.name}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-neutral-300 sm:text-xs">{type.tagline}</p>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6d28d9]">O que é</p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-700">{type.whatIsIt}</p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
                <p className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-neutral-500">
                  <Clock3 className="h-3 w-3 text-[#6d28d9]" /> Prazo estimado
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-neutral-900">{type.estimatedDelivery}</p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-2.5">
                <p className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-neutral-500">
                  <Layers3 className="h-3 w-3 text-[#6d28d9]" /> Ideal para
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10px] font-medium leading-snug text-neutral-700">{type.bestFor}</p>
              </div>
            </div>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#6d28d9]">O que você recebe</p>
            <ul className="mt-1.5 grid gap-1">
              {type.whatClientGets.slice(0, 6).map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-[11px] leading-snug text-neutral-700">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#6d28d9]">Páginas incluídas</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {type.pagesIncluded.map((page) => (
                <span
                  key={page}
                  className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-[9.5px] font-medium text-neutral-600"
                >
                  {page}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={whatsappLink(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-[0_10px_24px_rgba(37,211,102,0.35)] transition-transform hover:scale-[1.01] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Falar no WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  onRequest();
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d28d9] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#a855f7] sm:text-sm"
              >
                Solicitar Orçamento
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <p className="text-center text-[10px] leading-relaxed text-neutral-500">
                “{WHATSAPP_MESSAGE}” — mensagem já pronta para enviar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
