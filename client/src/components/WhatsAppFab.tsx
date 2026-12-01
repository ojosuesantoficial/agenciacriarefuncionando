import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/data/site";

export default function WhatsAppFab() {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowBubble(true), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = showBubble && !dismissed;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-end gap-2 sm:bottom-6 sm:right-6">
      {visible && (
        <div className="relative mb-1 max-w-[220px] rounded-2xl rounded-br-sm border border-neutral-200 bg-white p-3 pr-6 shadow-xl">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Fechar mensagem"
            className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <X className="h-3 w-3" />
          </button>
          <p className="text-[11px] font-bold text-neutral-900">Olá! 👋</p>
          <p className="mt-0.5 text-[10.5px] leading-relaxed text-neutral-600">
            Quer fazer o seu site? Fale agora com a nossa equipe no WhatsApp.
          </p>
        </div>
      )}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform hover:scale-105"
      >
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/60" />
        <MessageCircle className="relative h-7 w-7" />
      </a>
    </div>
  );
}
