import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Bot, Check, MessageCircle, Sparkles, UserRound, X } from "lucide-react";
import type { AIStyle } from "@/data/aiStyles";
import { whatsappLink } from "@/data/site";

interface AIStyleLeadModalProps {
  style: AIStyle | null;
  onClose: () => void;
}

type PhotoType = "Natal Infantil" | "Mesversário" | "Aniversário Infantil" | "Ainda não sei";
type Package = "Essencial · 5 fotos" | "Completo · 10 fotos" | "Premium · 20 fotos";

const PHOTO_TYPES: { label: PhotoType; detail: string }[] = [
  { label: "Natal Infantil", detail: "Uma lembrança mágica e cheia de encanto" },
  { label: "Mesversário", detail: "Cada fase do crescimento merece um registro" },
  { label: "Aniversário Infantil", detail: "Um ensaio especial para celebrar essa idade" },
  { label: "Ainda não sei", detail: "A Criare IA me ajuda a escolher" },
];

const PACKAGES: { label: Package; detail: string; highlight?: string }[] = [
  { label: "Essencial · 5 fotos", detail: "Para começar com os registros favoritos" },
  { label: "Completo · 10 fotos", detail: "O equilíbrio ideal para contar a história", highlight: "Mais escolhido" },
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
    if (style) {
      setPhotoType("");
      setSelectedPackage("");
      setName("");
      setPhone("");
      setStep(0);
      setError("");
    }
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
      setError(step === 3 ? "Informe seu nome e WhatsApp para continuar." : "Escolha uma opção para continuar.");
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
      className="fixed inset-0 z-[90] flex items-end justify-center bg-[#071321]/75 p-0 backdrop-blur-md sm:items-center sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Atendimento Criare IA para escolher um estilo de foto"
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] border border-white/20 bg-[#f7fbff] shadow-2xl sm:rounded-[30px] lg:flex-row"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar atendimento Criare IA"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0f2740]/75 text-white backdrop-blur-md transition hover:bg-[#0f2740]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative overflow-hidden bg-gradient-to-br from-[#0d2945] via-[#164d78] to-[#237fb0] p-5 text-white sm:p-7 lg:w-[40%] lg:p-8">
          <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold">Criare IA</p>
                <p className="flex items-center gap-1.5 text-[11px] text-cyan-100"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Online agora · Atendimento Criare</p>
              </div>
            </div>

            <div className="mt-8 max-w-sm">
              <p className="text-sm leading-relaxed text-blue-50">Oi! Eu vou te ajudar a transformar esse estilo em um ensaio inesquecível. São só algumas perguntas rápidas para encontrar a melhor opção para você.</p>
              <div className="mt-5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-cyan-100"><Sparkles className="h-3.5 w-3.5" /> Estilo selecionado</div>
                <div className="mt-3 flex items-center gap-3">
                  <img src={style.imageUrl} alt="" className="h-14 w-14 rounded-xl object-cover ring-1 ring-white/20" />
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-white">{style.name}</p><p className="mt-0.5 text-[10px] text-blue-100">Sua inspiração já está salva</p></div>
                </div>
              </div>
            </div>

            <div className="mt-auto hidden pt-8 lg:block">
              <p className="text-[11px] leading-relaxed text-blue-100/80">Você recebe um atendimento personalizado e um resumo pronto para continuar no WhatsApp.</p>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7 lg:p-8">
          <div className="pr-10">
            <div className="flex items-center justify-between gap-3">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#237fb0]">Atendimento personalizado</p><h2 className="mt-1 font-display text-xl font-extrabold text-[#102235] sm:text-2xl">Vamos criar essa aventura?</h2></div>
              <span className="shrink-0 text-[11px] font-bold text-neutral-400">{step + 1}/4</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-gradient-to-r from-[#237fb0] to-[#53c4e8] transition-all duration-300" style={{ width: `${progress}%` }} /></div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex max-w-[92%] items-start gap-2.5">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d9f2fb] text-[#237fb0]"><Bot className="h-3.5 w-3.5" /></div>
              <div className="rounded-2xl rounded-tl-md bg-white px-3.5 py-3 text-xs leading-relaxed text-neutral-700 shadow-sm ring-1 ring-blue-100">
                {step === 0 && <>Que bom ter encontrado um estilo! Queremos entender o momento que você quer registrar.</>}
                {step === 1 && <>Qual tipo de ensaio combina mais com o que você está imaginando?</>}
                {step === 2 && <>Perfeito. Agora escolha o tamanho da sua coleção de fotos.</>}
                {step === 3 && <>Último passo: como posso chamar você e por qual WhatsApp nossa equipe pode continuar?</>}
              </div>
            </div>

            {step === 0 && (
              <div className="ml-9 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => setStep(1)} className="rounded-2xl border border-blue-200 bg-white p-3 text-left text-xs font-bold text-[#165a84] transition hover:border-[#237fb0] hover:bg-blue-50">Quero criar essa aventura <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setStep(1)} className="rounded-2xl border border-neutral-200 bg-white p-3 text-left text-xs font-bold text-neutral-700 transition hover:border-[#237fb0] hover:bg-blue-50">Quero saber como funciona</button>
              </div>
            )}

            {step === 1 && <div className="ml-9 grid gap-2 sm:grid-cols-2">{PHOTO_TYPES.map((item) => <button key={item.label} type="button" onClick={() => { setPhotoType(item.label); setError(""); }} className={`rounded-2xl border p-3 text-left transition ${photoType === item.label ? "border-[#237fb0] bg-blue-50 ring-2 ring-blue-100" : "border-neutral-200 bg-white hover:border-blue-300"}`}><span className="flex items-center justify-between gap-2 text-xs font-bold text-[#19344b]">{item.label}{photoType === item.label && <Check className="h-4 w-4 text-[#237fb0]" />}</span><span className="mt-1 block text-[10px] leading-relaxed text-neutral-500">{item.detail}</span></button>)}</div>}

            {step === 2 && <div className="ml-9 space-y-2">{PACKAGES.map((item) => <button key={item.label} type="button" onClick={() => { setSelectedPackage(item.label); setError(""); }} className={`relative flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition ${selectedPackage === item.label ? "border-[#237fb0] bg-blue-50 ring-2 ring-blue-100" : "border-neutral-200 bg-white hover:border-blue-300"}`}><span><span className="flex items-center gap-2 text-xs font-bold text-[#19344b]">{item.label}{item.highlight && <span className="rounded-full bg-[#d9f2fb] px-2 py-0.5 text-[9px] font-bold text-[#237fb0]">{item.highlight}</span>}</span><span className="mt-1 block text-[10px] text-neutral-500">{item.detail}</span></span>{selectedPackage === item.label && <Check className="h-4 w-4 shrink-0 text-[#237fb0]" />}</button>)}</div>}

            {step === 3 && <div className="ml-9 grid gap-3 sm:grid-cols-2"><label className="text-[11px] font-bold text-neutral-700">Seu nome<input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="Como podemos chamar você?" className="mt-1 h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-xs font-normal outline-none transition focus:border-[#237fb0] focus:ring-2 focus:ring-blue-100" /></label><label className="text-[11px] font-bold text-neutral-700">Seu WhatsApp<input value={phone} onChange={(event) => { setPhone(event.target.value); setError(""); }} placeholder="(41) 99999-9999" className="mt-1 h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-xs font-normal outline-none transition focus:border-[#237fb0] focus:ring-2 focus:ring-blue-100" /></label></div>}

            {error && <p className="ml-9 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-700">{error}</p>}

            {step > 0 && <div className="ml-9 flex items-center justify-between gap-3"><button type="button" onClick={() => { setError(""); setStep((current) => Math.max(0, current - 1)); }} className="text-xs font-bold text-neutral-500 hover:text-[#237fb0]">Voltar</button><button type="button" onClick={step === 3 ? openWhatsApp : continueStep} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#237fb0] to-[#2aa8d1] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-105">{step === 3 ? <><MessageCircle className="h-3.5 w-3.5" /> Falar com a equipe no WhatsApp</> : <>Continuar <ArrowRight className="h-3.5 w-3.5" /></>}</button></div>}
          </div>

          <p className="mt-6 flex items-center gap-2 text-[10px] text-neutral-400"><UserRound className="h-3.5 w-3.5" /> Seus dados serão usados apenas para o atendimento da Agência Criare.</p>
        </div>
      </div>
    </div>
  );
}
