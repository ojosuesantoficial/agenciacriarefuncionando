import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { BRAND, BUDGET_PRESETS, MILESTONES, SERVICES, whatsappLink } from "@/data/site";

interface ContactProps {
  presetService?: string;
  presetToken?: string;
  presetKey?: number;
  presetStyle?: string;
}

const TECH_OPTIONS = [
  "Código Sob Medida",
  "Shopify & Shopify Plus",
  "WordPress & WooCommerce",
  "Aberto a Recomendação",
];

export default function Contact({ presetService, presetToken, presetKey, presetStyle }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [category, setCategory] = useState<string>(SERVICES[0].subcategories[0]);
  const [tech, setTech] = useState(TECH_OPTIONS[0]);
  const [budget, setBudget] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [sentVia, setSentVia] = useState<"whatsapp" | "email" | null>(null);
  const [error, setError] = useState("");

  const activeService = useMemo(
    () => SERVICES.find((item) => item.title === service) ?? SERVICES[0],
    [service],
  );

  useEffect(() => {
    if (presetService) {
      const found = SERVICES.find((item) => item.title === presetService);
      if (found) {
        setService(found.title);
        setCategory(found.subcategories[0]);
      }
    }
    if (presetToken) setToken(presetToken);
    if (presetStyle) setSelectedStyle(presetStyle);
    setSentVia(null);
  }, [presetService, presetToken, presetStyle, presetKey]);

  const handleService = (value: string) => {
    setService(value);
    const found = SERVICES.find((item) => item.title === value);
    setCategory(found?.subcategories[0] ?? "");
  };

  const buildMessage = () => `Olá! Estou no site e quero fazer meu projeto. Pode me ajudar?

• Nome: ${name}
• E-mail: ${email}${phone ? `\n• WhatsApp: ${phone}` : ""}
• Serviço: ${service} — ${category}${selectedStyle ? `\n• Estilo de foto escolhido: ${selectedStyle}` : ""}
• Tecnologia preferida: ${tech}${budget ? `\n• Orçamento previsto: ${budget}` : ""}${token ? `\n• Token de parceiro: ${token}` : ""}

Requisitos do projeto:
${message}`;

  const validate = () => {
    if (name.trim().length < 2) return "Informe seu nome completo.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Informe um e-mail válido.";
    if (message.trim().length < 10) return "Descreva brevemente o seu projeto (mínimo 10 caracteres).";
    return "";
  };

  const sendWhatsApp = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
    setSentVia("whatsapp");
  };

  const sendEmail = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    const subject = `Novo projeto: ${name} — ${service}`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
    setSentVia("email");
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-nav border-t border-neutral-200/60 bg-white px-4 py-10 sm:px-6 sm:py-14 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
              <Send className="h-3.5 w-3.5" />
              Começar um Projeto
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl lg:text-[42px]">
              Vamos Construir Algo <span className="text-gradient-purple">Incrível Juntos</span>
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Tem um projeto web, uma visão 3D interativa ou uma necessidade de design sob medida? Preencha o formulário ou fale direto com a gente.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  E-mail oficial
                </p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 flex items-center gap-2 font-display text-sm font-bold text-[#6d28d9] hover:text-[#a855f7] sm:text-base"
                >
                  <Mail className="h-4 w-4" />
                  {BRAND.email}
                </a>
                <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-500">
                  Ao clicar, seu aplicativo de e-mail abre. Respondemos todos os pedidos e escopos personalizados em 2 a 4 horas.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  WhatsApp direto
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-2 font-display text-sm font-bold text-[#6d28d9] hover:text-[#a855f7] sm:text-base"
                >
                  <Phone className="h-4 w-4" />
                  {BRAND.phoneDisplay}
                </a>
                <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-500">
                  Atendimento direto, sem intermediários. Seg a Dom · Fusos do mundo todo.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  <CreditCard className="h-3.5 w-3.5 text-[#6d28d9]" />
                  Pagamento em 3 etapas
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#0e0e0e]">25% · 35% · 40%</p>
                <div className="mt-2 space-y-1.5">
                  {MILESTONES.map((milestone) => (
                    <div key={milestone.stage} className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-neutral-600">{milestone.stage}</span>
                      <span className="font-bold text-[#6d28d9]">{milestone.percent}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Confidencialidade institucional &amp; NDA mútuo.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-[0_20px_50px_rgba(14,14,14,0.06)] sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-[11px] font-semibold text-neutral-700">
                  Seu nome *
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    placeholder="Nome completo"
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  />
                </label>
                <label className="text-[11px] font-semibold text-neutral-700">
                  Seu e-mail *
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    placeholder="voce@empresa.com"
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  />
                </label>
                <label className="text-[11px] font-semibold text-neutral-700">
                  WhatsApp
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+55 41 9 0000-0000"
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  />
                </label>
                <label className="text-[11px] font-semibold text-neutral-700">
                  Serviço necessário *
                  <select
                    value={service}
                    onChange={(event) => handleService(event.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] font-semibold text-neutral-700">
                  Categoria do serviço *
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  >
                    {activeService.subcategories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] font-semibold text-neutral-700">
                  Tecnologia / stack *
                  <select
                    value={tech}
                    onChange={(event) => setTech(event.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                  >
                    {TECH_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-3">
                <span className="text-[11px] font-semibold text-neutral-700">Orçamento previsto</span>
                <div className="mt-1 flex h-10 items-center rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-700">
                  {budget || "Escopo flexível"}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBudget(preset)}
                      className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                        budget === preset
                          ? "border-[#6d28d9] bg-[#6d28d9] text-white"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setBudget("Aberto a discussão")}
                    className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                      budget === "Aberto a discussão"
                        ? "border-[#6d28d9] bg-[#6d28d9] text-white"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-[#6d28d9]/40 hover:text-[#6d28d9]"
                    }`}
                  >
                    Aberto a discussão
                  </button>
                </div>
                <p className="mt-1.5 text-[10px] text-neutral-500">
                  Cronograma: 25% início · 35% meio do projeto · 40% entrega final
                </p>
              </div>

              <label className="mt-3 block text-[11px] font-semibold text-neutral-700">
                <span className="inline-flex items-center gap-1.5">
                  <Ticket className="h-3.5 w-3.5 text-[#6d28d9]" />
                  Token de parceiro (opcional)
                </span>
                <input
                  value={token}
                  onChange={(event) => setToken(event.target.value.toUpperCase())}
                  placeholder="CRI-PART-XXXX"
                  className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 font-mono text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-[#6d28d9]/50 focus:bg-white"
                />
              </label>

              <label className="mt-3 block text-[11px] font-semibold text-neutral-700">
                Requisitos e objetivos do projeto *
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  rows={4}
                  placeholder="Conte o que você precisa: páginas, funcionalidades, referências, prazo desejado..."
                  className="mt-1 w-full resize-none rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-900 outline-none focus:border-[#6d28d9]/50 focus:bg-white"
                />
              </label>

              {selectedStyle && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-purple-200 bg-purple-50 px-3 py-2.5 text-[11px] text-purple-900">
                  <span><strong>Estilo selecionado:</strong> {selectedStyle}</span>
                  <button type="button" onClick={() => setSelectedStyle("")} className="font-bold text-[#6d28d9] hover:text-[#a855f7]">
                    Remover
                  </button>
                </div>
              )}

              {error && (
                <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-700">
                  {error}
                </p>
              )}

              {sentVia && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-[11px] text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Pedido preparado! {sentVia === "whatsapp" ? "A conversa foi aberta no WhatsApp." : "Seu cliente de e-mail foi aberto."} Se a janela não abrir, use os botões abaixo.
                  </span>
                </div>
              )}

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#a855f7] px-4 py-3 text-xs font-bold text-white shadow-brand transition-transform hover:scale-[1.01] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar Pedido via WhatsApp
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={sendEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-neutral-800 transition-colors hover:border-[#6d28d9]/40 hover:text-[#6d28d9] sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Enviar por E-mail
                </button>
              </div>

              <p className="mt-2.5 text-center text-[10px] leading-relaxed text-neutral-500">
                Entrega direta para {BRAND.email} e conversa imediata com a equipe Criare no WhatsApp. Confidencialidade e NDA mútuo.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
