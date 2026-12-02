import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  CirclePlay,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  Play,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { BUSINESS_DEMO_SITES, type BusinessDemoSite } from "@/data/internalDemos";
import { whatsappLink } from "@/data/site";

function DemoNav({ demo }: { demo: BusinessDemoSite }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`relative z-20 border-b ${demo.dark ? "border-white/10 text-white" : "border-black/10 text-[#171717]"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="/" className="group inline-flex items-center gap-3 text-xs font-semibold opacity-75 transition-opacity hover:opacity-100">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-current text-[10px] font-black">AC</span>
          Voltar para Agência Criare
        </a>
        <a href="#inicio" className="font-display text-lg font-black tracking-[-0.05em] sm:text-xl">
          {demo.brand}
        </a>
        <nav className="hidden items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex">
          {demo.nav.map((item) => (
            <a key={item.href} href={item.href} className="opacity-65 transition-opacity hover:opacity-100">
              {item.label}
            </a>
          ))}
          <a href={whatsappLink(`Olá! Quero criar um site como o demo ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className={`rounded-full px-4 py-2 normal-case tracking-normal ${demo.dark ? "bg-white text-[#171717]" : "bg-[#171717] text-white"}`}>
            Falar com a Criare
          </a>
        </nav>
        <button type="button" aria-label="Abrir menu" onClick={() => setOpen((value) => !value)} className="md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className={`mx-5 mb-4 grid gap-2 rounded-2xl p-3 md:hidden ${demo.dark ? "bg-white/10" : "bg-black/5"}`}>
          {demo.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-xs font-bold">
              {item.label}
            </a>
          ))}
          <a href={whatsappLink(`Olá! Quero criar um site como o demo ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className="rounded-xl bg-[#6d28d9] px-3 py-2 text-center text-xs font-bold text-white">
            Falar com a Criare
          </a>
        </div>
      )}
    </header>
  );
}

function BrandMark({ demo }: { demo: BusinessDemoSite }) {
  return (
    <div className={`relative mx-auto aspect-square w-44 overflow-hidden rounded-[2.5rem] border shadow-2xl sm:w-56 ${demo.dark ? "border-white/20 bg-white/10" : "border-black/10 bg-white"}`}>
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-current opacity-15" />
      <div className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full border-[18px] border-current opacity-20" />
      <div className="absolute inset-5 grid place-items-center rounded-[1.8rem] border border-current/20">
        <span className="font-display text-6xl font-black tracking-[-0.14em]">{demo.monogram}</span>
      </div>
      <span className="absolute bottom-4 left-0 right-0 text-center text-[9px] font-black uppercase tracking-[0.3em] opacity-70">{demo.badge}</span>
    </div>
  );
}

function RestaurantBlocks({ demo }: { demo: BusinessDemoSite }) {
  const rows = [
    ["Pão de fermentação natural", "manteiga de ervas · 28"],
    ["Peixe na brasa", "milho tostado · cítricos · 76"],
    ["Legumes de estação", "mel picante · castanhas · 42"],
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {rows.map(([name, price], index) => (
        <article key={name} className="group rounded-3xl border border-white/10 bg-white/[0.07] p-5 transition-transform hover:-translate-y-1">
          <span className="text-3xl font-black text-amber-300">0{index + 1}</span>
          <h3 className="mt-9 font-display text-lg font-bold">{name}</h3>
          <p className="mt-2 text-xs text-white/55">{price}</p>
        </article>
      ))}
    </div>
  );
}

function PropertyBlocks() {
  const properties = [
    ["Casa Alva", "São Paulo · 420 m²", "R$ 4,8 mi", "PA"],
    ["Villa Maré", "Angra dos Reis · 680 m²", "R$ 7,2 mi", "VM"],
    ["Apartamento 302", "Curitiba · 188 m²", "R$ 1,9 mi", "A3"],
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {properties.map(([name, place, price, mark], index) => (
        <article key={name} className="group overflow-hidden rounded-[1.75rem] border border-[#25324b]/10 bg-white shadow-sm">
          <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${index === 0 ? "from-[#b9a78a] to-[#354555]" : index === 1 ? "from-[#d4c9b9] to-[#758d88]" : "from-[#c3c7d2] to-[#404d68]"}`}>
            <span className="absolute inset-0 opacity-30 [background-image:linear-gradient(120deg,transparent_40%,rgba(255,255,255,.55)_41%,transparent_43%),linear-gradient(0deg,rgba(0,0,0,.25),transparent)]" />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">Exclusivo</span>
            <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/80 text-xs font-black text-[#25324b]">{mark}</span>
          </div>
          <div className="p-4">
            <h3 className="font-display text-lg font-bold text-[#25324b]">{name}</h3>
            <p className="mt-1 text-xs text-[#25324b]/60">{place}</p>
            <div className="mt-4 flex items-center justify-between border-t border-[#25324b]/10 pt-3 text-xs font-bold text-[#25324b]">
              <span>{price}</span><ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function MenuBlocks({ demo, burger = false }: { demo: BusinessDemoSite; burger?: boolean }) {
  const items = burger
    ? [["O Clássico", "pão brioche · smash duplo · cheddar", "32"], ["Fumaça BBQ", "bacon crocante · cebola · molho da casa", "38"], ["Batata Club", "batata rústica · páprica · aioli", "18"]]
    : [["Margherita 17", "tomate san marzano · fior di latte · manjericão", "48"], ["Calabresa da Casa", "calabresa artesanal · cebola roxa · mel", "52"], ["Verde Bianca", "abobrinha · pesto · stracciatella", "56"]];
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map(([name, description, price], index) => (
        <article key={name} className="relative overflow-hidden rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,.07)]">
          <div className={`mb-8 grid h-16 w-16 place-items-center rounded-2xl text-2xl ${burger ? "bg-orange-100" : "bg-red-100"}`}>{burger ? ["🍔", "🔥", "🍟"][index] : ["🍕", "🌶️", "🌿"][index]}</div>
          <span className="absolute right-4 top-4 font-display text-sm font-black text-black/40">R$ {price}</span>
          <h3 className="font-display text-xl font-black">{name}</h3>
          <p className="mt-2 max-w-[22ch] text-xs leading-relaxed text-black/55">{description}</p>
          <button type="button" className="mt-6 inline-flex items-center gap-1 text-xs font-bold">Adicionar <PlusIcon /></button>
        </article>
      ))}
    </div>
  );
}

function PlusIcon() {
  return <span className="grid h-5 w-5 place-items-center rounded-full bg-black text-[14px] leading-none text-white">+</span>;
}

function StudioBlocks({ demo }: { demo: BusinessDemoSite }) {
  const works = ["Identidade de marca", "Espaço & experiência", "Produto digital"];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {works.map((work, index) => (
        <article key={work} className="group relative min-h-56 overflow-hidden rounded-[1.7rem] bg-[#121212] p-5 text-white">
          <div className={`absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl ${index === 0 ? "bg-fuchsia-500/40" : index === 1 ? "bg-cyan-400/30" : "bg-amber-300/30"}`} />
          <span className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Case 0{index + 1}</span>
          <h3 className="relative mt-24 max-w-[9ch] font-display text-xl font-black leading-none">{work}</h3>
          <ArrowUpRight className="absolute bottom-5 right-5 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </article>
      ))}
    </div>
  );
}

function FitnessBlocks() {
  const classes = [["Strength Lab", "06:30 · 08:00 · 18:30"], ["Mobility Flow", "07:30 · 12:15 · 19:30"], ["Run Club", "Sábados · 08:00"]];
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {classes.map(([name, time], index) => (
        <article key={name} className="rounded-2xl border border-[#152918]/15 bg-[#ecf3e7] p-5">
          <span className="text-3xl font-black text-[#79966d]">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-8 font-display text-xl font-black text-[#152918]">{name}</h3>
          <p className="mt-2 text-xs font-semibold text-[#152918]/55">{time}</p>
        </article>
      ))}
    </div>
  );
}

function PhotoBlocks() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {["from-[#dfc6ad] to-[#62504d]", "from-[#b7c3cb] to-[#333d47]", "from-[#d9ba9f] to-[#8a5a52]", "from-[#d9d1c4] to-[#776c65]"].map((gradient, index) => (
        <div key={gradient} className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br ${gradient}`}>
          <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(135deg,transparent_35%,rgba(255,255,255,.5)_36%,transparent_38%),linear-gradient(0deg,rgba(0,0,0,.35),transparent)]" />
          <span className="absolute bottom-3 left-3 text-[10px] font-bold text-white/80">0{index + 1} / 04</span>
          <CirclePlay className="absolute right-3 top-3 h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      ))}
    </div>
  );
}

function EcommerceBlocks({ demo }: { demo: BusinessDemoSite }) {
  const products = [["Lima elétrica", "Refrescante · 330 ml", "12"], ["Berry club", "Frutas vermelhas · 330 ml", "14"], ["Mix solar", "Cítrico · 6 latas", "64"]];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {products.map(([name, description, price], index) => (
        <article key={name} className="relative overflow-hidden rounded-[1.75rem] border border-[#17231f]/10 bg-white p-5 shadow-sm">
          <div className={`relative mx-auto mb-5 grid h-36 w-24 place-items-center rounded-[2rem] border-4 border-white/80 shadow-lg ${index === 0 ? "bg-lime-300" : index === 1 ? "bg-fuchsia-300" : "bg-orange-300"}`}>
            <span className="rotate-90 text-center text-[9px] font-black uppercase tracking-[0.18em] text-black/65">{demo.brand}</span>
          </div>
          <h3 className="font-display text-lg font-black">{name}</h3>
          <p className="mt-1 text-xs text-black/50">{description}</p>
          <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-3 text-sm font-black">R$ {price}<ShoppingBag className="h-4 w-4" /></div>
        </article>
      ))}
    </div>
  );
}

function DemoBlocks({ demo }: { demo: BusinessDemoSite }) {
  switch (demo.kind) {
    case "restaurant": return <RestaurantBlocks demo={demo} />;
    case "realestate": return <PropertyBlocks />;
    case "menu": return <MenuBlocks demo={demo} />;
    case "burger": return <MenuBlocks demo={demo} burger />;
    case "fitness": return <FitnessBlocks />;
    case "ecommerce": return <EcommerceBlocks demo={demo} />;
    case "photo": return <PhotoBlocks />;
    default: return <StudioBlocks demo={demo} />;
  }
}

export default function InternalDemo({ slug }: { slug: string }) {
  const demo = BUSINESS_DEMO_SITES.find((item) => item.slug === slug);
  if (!demo) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#fbfbfe] px-6 text-center">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d28d9]">Demo não encontrada</p><h1 className="mt-3 font-display text-4xl font-black">Esse projeto ainda está em produção.</h1><a className="mt-6 inline-flex rounded-full bg-[#6d28d9] px-5 py-3 text-sm font-bold text-white" href="/">Voltar para a Agência Criare</a></div>
      </main>
    );
  }

  return (
    <main id="inicio" className={`min-h-screen overflow-hidden ${demo.dark ? "bg-[#10100f] text-white" : demo.background}`}>
      <DemoNav demo={demo} />
      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:pb-28 sm:pt-24 lg:px-8">
        <div className={`pointer-events-none absolute -right-28 top-6 h-80 w-80 rounded-full blur-3xl ${demo.glow}`} />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] opacity-60"><Sparkles className="h-3.5 w-3.5" /> Demo ao vivo · {demo.category}</div>
            <h1 className="font-display text-5xl font-black leading-[0.9] tracking-[-0.07em] sm:text-7xl lg:text-[6.7rem]">{demo.headline}</h1>
            <p className="mt-7 max-w-xl text-sm leading-7 opacity-65 sm:text-base">{demo.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={whatsappLink(`Olá! Quero criar um site como o demo ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black ${demo.dark ? "bg-white text-black" : "bg-[#6d28d9] text-white"}`}>{demo.primaryAction}<ArrowRight className="h-4 w-4" /></a>
              <a href="#experiencia" className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-xs font-black opacity-70 transition-opacity hover:opacity-100">Explorar demo <MoveUpRight className="h-4 w-4" /></a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold opacity-55">
              {demo.stats.map(([value, label]) => <span key={label}><strong className="mr-1 font-display text-xl">{value}</strong>{label}</span>)}
            </div>
          </div>
          <div className={`relative rounded-[2.5rem] border p-6 shadow-2xl sm:p-10 ${demo.dark ? "border-white/15 bg-white/[0.06]" : "border-black/10 bg-white/60 backdrop-blur"}`}>
            <BrandMark demo={demo} />
            <div className="mt-7 text-center"><p className="text-[10px] font-black uppercase tracking-[0.28em] opacity-45">{demo.eyebrow}</p><p className="mx-auto mt-3 max-w-xs font-display text-xl font-black leading-tight">{demo.heroNote}</p></div>
            <div className="mt-7 flex flex-wrap justify-center gap-2">{demo.tags.map((tag) => <span key={tag} className="rounded-full border border-current/15 px-3 py-1.5 text-[10px] font-bold opacity-65">{tag}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="experiencia" className={`relative px-5 py-20 sm:py-28 lg:px-8 ${demo.sectionBackground}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-black uppercase tracking-[0.25em] opacity-50">{demo.sectionKicker}</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-black tracking-[-0.05em] sm:text-5xl">{demo.sectionTitle}</h2></div><span className="max-w-xs text-xs leading-relaxed opacity-55">{demo.sectionNote}</span></div>
          <DemoBlocks demo={demo} />
        </div>
      </section>

      <section id="sobre" className={`px-5 py-20 sm:py-28 lg:px-8 ${demo.dark ? "bg-white text-[#171717]" : "bg-[#171717] text-white"}`}>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="text-[10px] font-black uppercase tracking-[0.25em] opacity-50">Por que esse formato</p><h2 className="mt-4 max-w-xl font-display text-4xl font-black leading-none tracking-[-0.06em] sm:text-6xl">Uma experiência que parece feita para a sua marca.</h2></div><div className="grid gap-7 sm:grid-cols-2">{demo.features.map(([title, text]) => <div key={title} className="border-t border-current/15 pt-4"><Check className="h-4 w-4 opacity-55" /><h3 className="mt-5 font-display text-xl font-black">{title}</h3><p className="mt-2 text-sm leading-6 opacity-55">{text}</p></div>)}</div></div>
      </section>

      <footer id="contato" className={`px-5 py-16 lg:px-8 ${demo.dark ? "bg-[#10100f]" : demo.background}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] border border-current/10 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between"><div><p className="text-[10px] font-black uppercase tracking-[0.25em] opacity-50">Próximo passo</p><h2 className="mt-3 max-w-xl font-display text-4xl font-black leading-none tracking-[-0.06em] sm:text-5xl">Seu negócio também pode ter uma presença assim.</h2></div><a href={whatsappLink(`Olá! Quero criar um site como o demo ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-black text-white">Falar no WhatsApp <Phone className="h-4 w-4" /></a></div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 text-[10px] font-bold uppercase tracking-[0.18em] opacity-45 sm:flex-row sm:items-center sm:justify-between"><span>Demo criada pela Agência Criare</span><a href="/" className="inline-flex items-center gap-1">Ver todos os projetos <ChevronRight className="h-3 w-3" /></a></div>
      </footer>
    </main>
  );
}
