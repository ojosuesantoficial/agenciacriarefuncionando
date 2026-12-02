import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  ClipboardCheck,
  Copy,
  Handshake,
  Mail,
  MessageCircle,
  Search,
  Ticket,
  TrendingUp,
} from "lucide-react";
import { PAYOUT_METHODS, SERVICES, whatsappLink } from "@/data/site";

interface PartnerSlip {
  token: string;
  name: string;
  email: string;
  whatsapp: string;
  payout: string;
  service: string;
  category: string;
  createdAt: string;
}

const STORAGE_KEY = "criare_partner_slips";

function makeToken() {
  const random = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
  return `CRI-PART-${random || "2026"}`;
}

export default function Referral() {
  const [tab, setTab] = useState<"generate" | "track">("generate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [payout, setPayout] = useState(PAYOUT_METHODS[0]);
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [category, setCategory] = useState(SERVICES[0].subcategories[0]);
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [scope, setScope] = useState("");
  const [slip, setSlip] = useState<PartnerSlip | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedSlips, setSavedSlips] = useState<PartnerSlip[]>([]);
  const [searchToken, setSearchToken] = useState("");
  const [searchResult, setSearchResult] = useState<PartnerSlip | null | "empty">(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedSlips(JSON.parse(raw) as PartnerSlip[]);
    } catch {
      /* ignore corrupted storage */
    }
  }, []);

  const activeService = useMemo(
    () => SERVICES.find((item) => item.title === service) ?? SERVICES[0],
    [service],
  );

  const handleServiceChange = (value: string) => {
    setService(value);
    const found = SERVICES.find((item) => item.title === value);
    setCategory(found?.subcategories[0] ?? "");
  };

  const handleGenerate = (event: React.FormEvent) => {
    event.preventDefault();
    const newSlip: PartnerSlip = {
      token: makeToken(),
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      payout,
      service,
      category,
      createdAt: new Date().toISOString(),
    };
    const next = [newSlip, ...savedSlips];
    setSavedSlips(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    setSlip(newSlip);
    setCopied(false);
  };

  const shareText = slip
    ? `Olá! Fui indicado pela Agencia Criare através do token de parceiro ${slip.token}. Quero um projeto de ${slip.service} (${slip.category}).`
    : "";

  const handleTrack = (event: React.FormEvent) => {
    event.preventDefault();
    const term = searchToken.trim().toUpperCase();
    const found = savedSlips.find((item) => item.token.toUpperCase() === term);
    setSearchResult(found ?? "empty");
  };

  return (
    <section
      id="referral"
      className="relative scroll-mt-nav overflow-hidden bg-neutral-950 px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#6d28d9]/35 blur-[110px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#a855f7]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl xl:max-w-[1400px]">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-200 sm:text-xs">
            <Handshake className="h-3.5 w-3.5" />
            Programa de Parceiros
            <span className="text-white/30">·</span>
            <span className="text-white">20% de Comissão em Cada Projeto</span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight xs:text-3xl sm:text-4xl md:text-5xl">
            Traga Clientes &amp; Ganhe <span className="text-[#c084fc]">20% de Comissão</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Gere seu token de parceiro, conecte clientes ao estúdio e receba seus 20% em marcos claros: 5% no kickoff (quando o cliente paga 25%), 5% na demonstração intermediária (quando o cliente paga 35%) e 10% na entrega final (quando o cliente paga os 40%).
          </p>
        </div>

        <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-[10px] font-semibold text-neutral-300 sm:text-[11px]">
          {["1. Obtenha Token & Recibo", "2. Conecte o Cliente", "3. Comissão de 20% (5% + 5% + 10%)"].map((step, stepIndex) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">{step}</span>
              {stepIndex < 2 && <ArrowRight className="h-3 w-3 text-purple-400" />}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-xl">
          <div className="flex border-b border-white/10">
            {[
              { id: "generate" as const, label: "1. Token & Recibo", icon: Ticket },
              { id: "track" as const, label: "2. Acompanhar Status", icon: TrendingUp },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-1 items-center justify-center gap-2 px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  tab === item.id ? "bg-white/[0.06] text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            ))}
          </div>

          {tab === "generate" ? (
            <div className="p-4 sm:p-6">
              {slip ? (
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <BadgeCheck className="h-5 w-5" />
                    <span className="text-sm font-bold">Token de parceiro gerado com sucesso!</span>
                  </div>
                  <p className="mt-1 text-xs text-emerald-100/80">
                    Compartilhe este token com o seu cliente. Ele garante a sua comissão de 20% sobre o projeto.
                  </p>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-white/15 bg-neutral-950/60 px-4 py-3">
                      <span className="font-mono text-sm font-bold tracking-wider text-white">{slip.token}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(slip.token).catch(() => {});
                          setCopied(true);
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-300 hover:text-white"
                      >
                        {copied ? <ClipboardCheck className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copiado" : "Copiar"}
                      </button>
                    </div>
                    <span className="rounded-xl border border-white/15 bg-neutral-950/60 px-3 py-3 text-[11px] text-neutral-300">
                      {slip.service} · {slip.category}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
                    {[
                      ["5%", "Kickoff"],
                      ["5%", "Meio do projeto"],
                      ["10%", "Entrega final"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-lg border border-white/10 bg-white/5 px-2 py-2">
                        <p className="font-display text-base font-extrabold text-white">{value}</p>
                        <p className="text-neutral-400">{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <a
                      href={whatsappLink(shareText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Compartilhar no WhatsApp
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(`Indicação de parceiro ${slip.token} — Agencia Criare`)}&body=${encodeURIComponent(shareText)}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                    >
                      <Mail className="h-4 w-4" />
                      Enviar por e-mail
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSlip(null)}
                    className="mt-3 w-full rounded-full border border-white/15 px-4 py-2 text-[11px] font-semibold text-neutral-300 hover:text-white"
                  >
                    Gerar outro token
                  </button>
                </div>
              ) : (
                <form onSubmit={handleGenerate} className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="text-[11px] font-semibold text-neutral-300">
                      Seu nome *
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                        placeholder="Nome completo"
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                      />
                    </label>
                    <label className="text-[11px] font-semibold text-neutral-300">
                      Seu e-mail *
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        placeholder="voce@gmail.com"
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                      />
                    </label>
                    <label className="text-[11px] font-semibold text-neutral-300">
                      WhatsApp (opcional)
                      <input
                        value={whatsapp}
                        onChange={(event) => setWhatsapp(event.target.value)}
                        placeholder="+55 41 9 0000-0000"
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                      />
                    </label>
                    <label className="text-[11px] font-semibold text-neutral-300">
                      Forma de pagamento *
                      <select
                        value={payout}
                        onChange={(event) => setPayout(event.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none focus:border-purple-400/60"
                      >
                        {PAYOUT_METHODS.map((method) => (
                          <option key={method} value={method} className="bg-neutral-900">
                            {method}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-[11px] font-semibold text-neutral-300">
                      Serviço *
                      <select
                        value={service}
                        onChange={(event) => handleServiceChange(event.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none focus:border-purple-400/60"
                      >
                        {SERVICES.map((item) => (
                          <option key={item.id} value={item.title} className="bg-neutral-900">
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-[11px] font-semibold text-neutral-300">
                      Categoria / Escopo *
                      <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none focus:border-purple-400/60"
                      >
                        {activeService.subcategories.map((item) => (
                          <option key={item} value={item} className="bg-neutral-900">
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Dados do cliente (opcional — se já tiver)
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        value={clientName}
                        onChange={(event) => setClientName(event.target.value)}
                        placeholder="Nome da empresa / cliente"
                        className="h-9 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                      />
                      <input
                        value={clientContact}
                        onChange={(event) => setClientContact(event.target.value)}
                        placeholder="E-mail ou telefone do cliente"
                        className="h-9 w-full rounded-lg border border-white/15 bg-neutral-900/70 px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                      />
                    </div>
                    <textarea
                      value={scope}
                      onChange={(event) => setScope(event.target.value)}
                      rows={2}
                      placeholder="Escopo ou necessidade do cliente (opcional)"
                      className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-neutral-900/70 p-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#a855f7] px-5 py-3 text-xs font-bold text-white shadow-brand transition-transform hover:scale-[1.01] sm:text-sm"
                  >
                    <Ticket className="h-4 w-4" />
                    Gerar Token de Parceiro &amp; Recibo de 20%
                  </button>

                  <p className="text-center text-[10px] text-neutral-500">
                    Comissão de 20%: 5% kickoff (cliente 25%) · 5% meio (cliente 35%) · 10% lançamento (cliente 40%)
                  </p>
                </form>
              )}
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <form onSubmit={handleTrack} className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
                  <input
                    value={searchToken}
                    onChange={(event) => setSearchToken(event.target.value)}
                    placeholder="Digite seu token (ex.: CRI-PART-2026)"
                    className="h-11 w-full rounded-full border border-white/15 bg-neutral-900/70 pl-9 pr-4 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-purple-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d28d9] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#a855f7]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Consultar
                </button>
              </form>

              {searchResult === "empty" && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center text-xs text-neutral-300">
                  Não encontramos um token com esse código. Verifique se digitou corretamente ou gere um novo token na aba “Token &amp; Recibo”.
                </div>
              )}

              {searchResult && searchResult !== "empty" && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-sm font-bold text-white">{searchResult.token}</p>
                      <p className="text-[11px] text-neutral-400">
                        {searchResult.service} · {searchResult.category}
                      </p>
                    </div>
                    <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-[10px] font-bold text-purple-200">
                      Em negociação
                    </span>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {[
                      ["25%", "Kickoff", "Aguardando"],
                      ["35%", "Meio do projeto", "Pendente"],
                      ["40%", "Entrega final", "Pendente"],
                    ].map(([percent, label, status]) => (
                      <div key={label} className="rounded-xl border border-white/10 bg-neutral-900/60 p-3">
                        <p className="font-display text-lg font-extrabold text-white">{percent}</p>
                        <p className="text-[10px] text-neutral-400">{label}</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300">
                          <Banknote className="h-3 w-3" /> {status}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] text-neutral-400">
                    Página de status: o estúdio atualiza cada marco assim que o cliente confirma o pagamento correspondente.
                  </p>
                </div>
              )}

              {savedSlips.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                    Tokens gerados neste dispositivo
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {savedSlips.slice(0, 6).map((item) => (
                      <button
                        key={item.token}
                        type="button"
                        onClick={() => {
                          setSearchToken(item.token);
                          setSearchResult(item);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-neutral-300 hover:text-white"
                      >
                        <Check className="h-3 w-3 text-emerald-400" />
                        {item.token}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
