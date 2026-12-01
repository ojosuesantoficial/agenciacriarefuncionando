import { useEffect, useState } from "react";
import { CheckCircle2, Star, X } from "lucide-react";
import { SERVICES, type Review } from "@/data/site";

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (review: Review) => void;
}

export default function ReviewModal({ open, onClose, onSubmit }: ReviewModalProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState<string>(SERVICES[0].title);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [quote, setQuote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setSent(false);
      setName("");
      setRole("");
      setLocation("");
      setQuote("");
      setRating(5);
    }
  }, [open]);

  if (!open) return null;

  const canSubmit = name.trim().length > 1 && quote.trim().length > 12;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || "Cliente",
      location: location.trim() || "Brasil",
      flag: "🇧🇷",
      projectType,
      quote: quote.trim(),
      rating,
    });
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center bg-neutral-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-neutral-200 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#0e0e0e]">Deixe sua Avaliação</h3>
            <p className="mt-1 text-xs text-neutral-500">
              Conte como foi trabalhar com a Agencia Criare. Avaliações passam por moderação antes da publicação.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
            <p className="mt-2 text-sm font-bold text-emerald-900">Avaliação enviada com sucesso!</p>
            <p className="mt-1 text-xs text-emerald-800">
              Obrigado pelo retorno. Sua avaliação já aparece na lista e será revisada pela nossa equipe.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="col-span-2 text-[11px] font-semibold text-neutral-700">
                Seu nome *
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs outline-none focus:border-[#1430d8]/50 focus:bg-white"
                  placeholder="Nome e sobrenome"
                />
              </label>
              <label className="text-[11px] font-semibold text-neutral-700">
                Cargo / Empresa
                <input
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs outline-none focus:border-[#1430d8]/50 focus:bg-white"
                  placeholder="Fundador"
                />
              </label>
              <label className="text-[11px] font-semibold text-neutral-700">
                Cidade / País
                <input
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs outline-none focus:border-[#1430d8]/50 focus:bg-white"
                  placeholder="São Paulo, Brasil"
                />
              </label>
              <label className="col-span-2 text-[11px] font-semibold text-neutral-700">
                Serviço contratado
                <select
                  value={projectType}
                  onChange={(event) => setProjectType(event.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs outline-none focus:border-[#1430d8]/50 focus:bg-white"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-neutral-700">Sua nota</span>
              <div className="mt-1 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHover(value)}
                    onMouseLeave={() => setHover(0)}
                    aria-label={`${value} estrelas`}
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        value <= (hover || rating) ? "fill-amber-400 text-amber-400" : "text-neutral-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-1 text-xs font-bold text-neutral-700">{rating.toFixed(1)}</span>
              </div>
            </div>

            <label className="block text-[11px] font-semibold text-neutral-700">
              Sua avaliação *
              <textarea
                value={quote}
                onChange={(event) => setQuote(event.target.value)}
                required
                rows={4}
                className="mt-1 w-full resize-none rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs outline-none focus:border-[#1430d8]/50 focus:bg-white"
                placeholder="Como foi o processo, a comunicação e o resultado final?"
              />
            </label>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-full bg-[#1430d8] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0075f7] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enviar Avaliação
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
