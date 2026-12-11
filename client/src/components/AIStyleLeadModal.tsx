import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Bot, Check, MessageCircle, Sparkles, UserRound, X } from "lucide-react";
import type { AIStyle } from "@/data/aiStyles";
import { whatsappLink } from "@/data/site";

interface AIStyleLeadModalProps {
  style: AIStyle | null;
  onClose: () => void;
}

type PhotoType = "Natal Infantil" | "Mesversário" | "Aniversário Infantil" | "Ainda não sei";
type Package = "Essencial · 5 fotos" | "Completo · 10 fotos" | "Premium · 20 fotos";

type Album = {
  label: PhotoType;
  detail: string;
  image: string;
};

const ALBUMS: Album[] = [
  {
    label: "Natal Infantil",
    detail: "Cenários mágicos, luzes e memórias de Natal",
    image: "/images/ai-styles/natal-infantil/071-natal-infantil.jpg",
  },
  {
    label: "Mesversário",
    detail: "Cada fase do crescimento em um ensaio único",
    image: "/images/ai-styles/natal-infantil/075-natal-infantil.jpg",
  },
  {
    label: "Aniversário Infantil",
    detail: "Bolos, balões e uma celebração inesquecível",
    image: "/images/ai-styles/natal-infantil/076-natal-infantil.jpg",
  },
  {
    label: "Ainda não sei",
    detail: "A Criare IA ajuda você a escolher o melhor tema",
    image: "/images/ai-styles/natal-infantil/074-natal-infantil.jpg",
  },
];

const PACKAGES: { label: Package; detail: string; highlight?: string }[] = [
  { label: "Essencial · 5 fotos", detail: "Para começar com os registros favoritos" },
  { label: "Completo · 10 fotos", detail: "O equilíbrio ideal para contar essa história", highlight: "Mais escolhido" },
  { label: "Premium · 20 fotos", detail: "Uma coleção completa para guardar e compartilhar" },
];

export default function AIStyleLeadModal({ style, onClose }: AIStyleLeadModalProps) {
  const [photoType, setPhotoType] = useState<PhotoType | "">("");
  const [selectedPackage, setSelectedPackage] = useState<Package | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!style) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [style, onClose]);

  useEffect(() => {
    if (!style) return;
    setPhotoType("");
    setSelectedPackage("");
    setName("");
    setPhone("");
    setStep(0);
    setError("");
  }, [style?.id]);

  const progress = Math.min(100, ((step + 1) / 4) * 100);
  const canContinue = useMemo(() => {
    if (step === 1) return Boolean(photoType);
    if (step === 2) return Boolean(selectedPackage);
    if (step === 3) return name.trim().length >= 2 && phone.trim().length >= 8;
    return true;
  }, [name, phone, photoType, selectedPackage, step]);

  if (!style) return null;

  const continueStep = () => {
    if (!canContinue) {
      setError(step === 3 ? "Informe seu nome e WhatsApp para continuar." : "Escolha um álbum para continuar.");
      return;
    }
    setError("");
    setStep((current) => Math.min(3, current + 1));
  };

  const buildMessage = () => `Olá! Vim pelo site da Agência Criare e quero criar um ensaio infantil com IA.

• Nome: ${name}
• WhatsApp: ${phone}
• Estilo escolhido: ${style.name}
• Tipo de ensaio: ${photoType || "Ainda não sei"}
• Pacote de interesse: ${selectedPackage}

Pode me explicar os próximos passos?`;

  const openWhatsApp = () => {
    if (!canContinue) {
      setError("Informe seu nome e WhatsApp para falar com a equipe.");
      return;
    }
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061321]/85 p-2 backdrop-blur-lg sm:p-5 lg:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Página de atendimento Criare IA"
    >
      <div
        className="relative flex h-[min(920px,96vh)] w-full max-w-7xl flex-col overflow-hidden rounded-[28px] border border-white/25 bg-[#f6faff] shadow-[0_30px_100px_rgba(0,0,0,0.42)] sm:rounded-[36px] lg:flex-row"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar atendimento Criare IA"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0c2945]/80 text-white backdrop-blur-md transition hover:bg-[#0c2945] sm:right-6 sm:top-6"
        >
          <X className="h-5 w-5" />
        </button>

        <aside className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#09213a] via-[#124b73] to-[#2493bd] p-6 text-white sm:p-9 lg:w-[36%] lg:p-12">
          <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/15 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
                <Bot className="h-7 w-7" />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight">Criare IA</p>
                <p className="mt-1 flex items-center gap-2 text-xs font-medium text-cyan-100"><span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]" /> Online agora</p>
              </div>
            </div>

            <div className="mt-10 max-w-md lg:mt-16">
              <p className="text-base leading-relaxed text-blue-50 sm:text-lg">Oi! Eu vou te ajudar a transformar esse estilo em um ensaio inesquecível.</p>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/85 sm:text-base">Escolha uma inspiração, conte o momento que você quer guardar e eu preparo o próximo passo para você.</p>
            </div>

            <div className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:mt-12 sm:p-5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-100"><Sparkles className="h-4 w-4" /> Estilo selecionado</div>
              <div className="mt-4 flex items-center gap-4">
                <img src={style.imageUrl} alt="" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-white/25" />
                <div className="min-w-0"><p className="text-base font-extrabold leading-tight text-white sm:text-lg">{style.name}</p><p className="mt-1 text-xs leading-relaxed text-blue-100">Sua inspiração já está salva no atendimento.</p></div>
              </div>
            </div>

            <div className="mt-auto hidden pt-10 lg:block">
              <p className="text-xs leading-relaxed text-blue-100/80">Atendimento simples, humano e personalizado para você escolher com segurança.</p>
            </div>
          </div>
        </aside>

        <section className="min-h-0 flex-1 overflow-y-auto bg-[#f8fbff] p-6 sm:p-9 lg:p-12">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-start justify-between gap-4 pr-12">
              <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#147ba9]">Atendimento personalizado</p><h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#102235] sm:text-4xl">Vamos criar essa aventura?</h2></div>
              <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-extrabold text-[#147ba9]">{step + 1} de 4</span>
            </div>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-gradient-to-r from-[#147ba9] to-[#53c9e9] transition-all duration-300" style={{ width: `${progress}%` }} /></div>

            <div className="mt-8 flex items-start gap-3">
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9f2fb] text-[#147ba9]"><Bot className="h-5 w-5" /></div>
              <div className="rounded-3xl rounded-tl-lg bg-white px-5 py-4 text-base leading-relaxed text-[#284157] shadow-sm ring-1 ring-blue-100 sm:text-lg">
                {step === 0 && <>Que bom ter encontrado um estilo! Vamos descobrir juntos a melhor experiência para a sua criança.</>}
                {step === 1 && <>Qual álbum combina mais com o momento que você quer registrar?</>}
                {step === 2 && <>Perfeito! Agora escolha o tamanho da sua coleção de fotos.</>}
                {step === 3 && <>Último passo: como posso chamar você e por qual WhatsApp nossa equipe pode continuar?</>}
              </div>
            </div>

            {step === 0 && (
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => setStep(1)} className="min-h-16 rounded-2xl border-2 border-[#b9e4f2] bg-white px-5 py-4 text-left text-base font-extrabold text-[#145c82] shadow-sm transition hover:-translate-y-0.5 hover:border-[#147ba9] hover:bg-blue-50">Quero criar essa aventura <ArrowRight className="ml-1 inline h-5 w-5" /></button>
                <button type="button" onClick={() => setStep(1)} className="min-h-16 rounded-2xl border-2 border-neutral-200 bg-white px-5 py-4 text-left text-base font-extrabold text-[#284157] shadow-sm transition hover:-translate-y-0.5 hover:border-[#147ba9] hover:bg-blue-50">Quero saber como funciona</button>
              </div>
            )}

            {step === 1 && (
              <div className="mt-7 grid grid-cols-2 gap-4">
                {ALBUMS.map((album) => (
                  <button
                    key={album.label}
                    type="button"
                    onClick={() => { setPhotoType(album.label); setError(""); }}
                    className={`group overflow-hidden rounded-3xl border-2 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${photoType === album.label ? "border-[#147ba9] ring-4 ring-blue-100" : "border-neutral-200 hover:border-[#80cce3]"}`}
                  >
                    <div className="relative aspect-square overflow-hidden bg-blue-50"><img src={album.image} alt={`Álbum ${album.label}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#071b2d]/75 via-transparent to-transparent" /><span className="absolute bottom-3 left-3 right-3 text-base font-extrabold text-white sm:text-lg">{album.label}</span>{photoType === album.label && <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#147ba9] text-white shadow-lg"><Check className="h-5 w-5" /></span>}</div>
                    <div className="p-4"><p className="text-sm leading-relaxed text-neutral-600 sm:text-base">{album.detail}</p></div>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="mt-7 space-y-4">
                {PACKAGES.map((item) => (
                  <button key={item.label} type="button" onClick={() => { setSelectedPackage(item.label); setError(""); }} className={`flex w-full items-center justify-between gap-4 rounded-3xl border-2 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${selectedPackage === item.label ? "border-[#147ba9] bg-blue-50 ring-4 ring-blue-100" : "border-neutral-200 hover:border-[#80cce3]"}`}>
                    <span><span className="flex flex-wrap items-center gap-2 text-lg font-extrabold text-[#19344b] sm:text-xl">{item.label}{item.highlight && <span className="rounded-full bg-[#d9f2fb] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#147ba9]">{item.highlight}</span>}</span><span className="mt-2 block text-sm leading-relaxed text-neutral-600 sm:text-base">{item.detail}</span></span>
                    {selectedPackage === item.label && <Check className="h-7 w-7 shrink-0 text-[#147ba9]" />}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-extrabold text-[#284157]">Seu nome<input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="Como podemos chamar você?" className="mt-2 h-14 w-full rounded-2xl border-2 border-neutral-200 bg-white px-4 text-base font-normal outline-none transition focus:border-[#147ba9] focus:ring-4 focus:ring-blue-100" /></label>
                <label className="text-sm font-extrabold text-[#284157]">Seu WhatsApp<input value={phone} onChange={(event) => { setPhone(event.target.value); setError(""); }} placeholder="(41) 99999-9999" className="mt-2 h-14 w-full rounded-2xl border-2 border-neutral-200 bg-white px-4 text-base font-normal outline-none transition focus:border-[#147ba9] focus:ring-4 focus:ring-blue-100" /></label>
              </div>
            )}

            {error && <p className="mt-5 rounded-2xl border-2 border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}

            {step > 0 && (
              <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={() => { setError(""); setStep((current) => Math.max(0, current - 1)); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 text-base font-bold text-neutral-500 transition hover:bg-neutral-100 hover:text-[#147ba9]"><ArrowLeft className="h-5 w-5" /> Voltar</button>
                <button type="button" onClick={step === 3 ? openWhatsApp : continueStep} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#147ba9] to-[#26afd2] px-6 text-base font-extrabold text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-0.5 hover:brightness-105 sm:min-w-[230px]">{step === 3 ? <><MessageCircle className="h-5 w-5" /> Falar com a equipe</> : <>Continuar <ArrowRight className="h-5 w-5" /></>}</button>
              </div>
            )}

            <p className="mt-8 flex items-center gap-2 text-xs text-neutral-400"><UserRound className="h-4 w-4" /> Seus dados serão usados apenas para o atendimento da Agência Criare.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
