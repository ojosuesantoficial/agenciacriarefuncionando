import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Circle, Compass, ExternalLink, Menu, MoveUpRight, Play, Plus, Sparkles, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROMPT_DEMOS, type PromptDemoSite } from "@/data/promptDemos";
import { whatsappLink } from "@/data/site";

function PromptNav({ demo }: { demo: PromptDemoSite }) {
  const [open, setOpen] = useState(false);
  return <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10 text-white">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
      <a href="/" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/65 hover:text-white"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/30 text-[9px] text-white">AC</span> Voltar para Criare</a>
      <a href="#home" className="font-display text-lg font-black tracking-[-0.06em]">{demo.brand}<span style={{ color: demo.accent }}>.</span></a>
      <nav className="hidden items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] md:flex"><a href="#work" className="text-white/65 hover:text-white">Experiência</a><a href="#story" className="text-white/65 hover:text-white">História</a><a href="#contact" className="rounded-full border border-white/25 px-4 py-2 text-white hover:bg-white hover:text-black">Falar com a Criare</a></nav>
      <button type="button" aria-label="Menu" className="md:hidden" onClick={() => setOpen((value) => !value)}>{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
    </div>
    {open && <div className="mx-5 mb-5 grid gap-2 rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl md:hidden"><a href="#work" onClick={() => setOpen(false)} className="p-2 text-xs font-bold">Experiência</a><a href="#story" onClick={() => setOpen(false)} className="p-2 text-xs font-bold">História</a><a href={whatsappLink(`Olá! Quero um site inspirado no demo ${demo.brand}. Pode me ajudar?`)} className="rounded-full bg-white px-4 py-2 text-center text-xs font-black text-black">Falar com a Criare</a></div>}
  </header>;
}

function WatchVisual({ demo }: { demo: PromptDemoSite }) {
  const collections = [
    ["ROYAL OCEAN", "Precision beyond the horizon", "#8b5cf6", "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/watch_blue.png"],
    ["SAHARA HERITAGE", "Timeless as the desert winds", "#d4a017", "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/watch_desert.png"],
    ["ROSE ELEGANCE", "Luxury worn like jewelry", "#ec4899", "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/watch_rose.png"],
    ["NOIR CRIMSON", "Built for passion and power", "#9f1239", "https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/watch_sensual.png"],
  ];
  const [active, setActive] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState<number | null>(null);
  const current = collections[active];

  return (
    <div className="min-h-screen overflow-hidden bg-[#020202] text-white">
      <section id="home" className="relative flex min-h-[720px] items-center overflow-hidden px-5 py-32 sm:px-10 lg:min-h-screen lg:px-20">
        <video className="absolute inset-0 h-full w-full object-cover opacity-60" autoPlay loop muted playsInline poster="/images/showcases/vauban-geneve.webp">
          <source src={demo.media} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35" />
        <div className="absolute inset-0 [background:radial-gradient(circle_at_70%_40%,#d4a95f28,transparent_28%)]" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="max-w-xl">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">{demo.eyebrow}</p>
            <h1 className="font-serif text-6xl font-black leading-[.86] tracking-[-0.07em] sm:text-8xl lg:text-9xl">Time<br /><span style={{ color: demo.accent }}>is an art.</span></h1>
            <p className="mt-7 max-w-sm text-sm leading-6 text-white/60">{demo.description}</p>
            <a href="#collections" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-bold transition hover:bg-white hover:text-black">Descobrir coleções <ArrowDown className="h-4 w-4" /></a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div className="absolute inset-[8%] rounded-full border border-white/15 [animation:prompt-orbit_30s_linear_infinite]" />
            <div className="absolute inset-[14%] rounded-full border-[18px] border-white/10 bg-gradient-to-br from-neutral-200 via-neutral-500 to-neutral-900 shadow-[0_0_100px_rgba(212,169,95,.28)] [animation:prompt-float_7s_ease-in-out_infinite]" />
            <img src={current[3]} alt={current[0]} className="absolute inset-[18%] h-[64%] w-[64%] object-contain transition-all duration-700" />
            <div className="absolute inset-[28%] rounded-full border border-black/30 bg-black/5 backdrop-blur-[1px]">
              <div className="absolute left-1/2 top-1/2 h-[36%] w-1 -translate-x-1/2 -translate-y-full rounded-full bg-black" style={{ transform: `translateX(-50%) rotate(${active * 26 + 28}deg)`, transformOrigin: "50% 100%" }} />
              <div className="absolute left-1/2 top-1/2 h-[28%] w-1 -translate-x-1/2 -translate-y-full rounded-full bg-[#d4a95f]" style={{ transform: `translateX(-50%) rotate(${active * 41 + 150}deg)`, transformOrigin: "50% 100%" }} />
              <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4a95f]" />
            </div>
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-2 rounded-full border border-white/15 bg-black/60 p-2 backdrop-blur-md">
              {collections.map(([name, , color], index) => <button key={name} type="button" onClick={() => setActive(index)} aria-label={name} className="h-3 w-3 rounded-full border border-white/50 transition-transform hover:scale-150" style={{ background: color, opacity: active === index ? 1 : .35 }} />)}
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="relative bg-[#050505] px-5 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.35em] text-[#d4a95f]">01 — Collections</p>
            <h2 className="mt-5 max-w-xl font-serif text-5xl font-black leading-[.9] sm:text-7xl">Precision that<br /><em className="font-normal" style={{ color: current[2] }}>becomes legacy.</em></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">Quatro interpretações da mesma obsessão: proporção, matéria e movimento em equilíbrio absoluto.</p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-[10px] uppercase tracking-[.18em] text-white/45"><div className="border-t border-white/15 pt-3">Automatic movement</div><div className="border-t border-white/15 pt-3">72h power reserve</div><div className="border-t border-white/15 pt-3">Titanium case</div><div className="border-t border-white/15 pt-3">100m water resistance</div></div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[.03] p-6 sm:p-10">
            <div className="flex items-start justify-between"><span className="text-[10px] font-bold tracking-[.3em] text-white/35">{String(active + 1).padStart(2, "0")} / 04</span><span className="text-[10px] font-bold uppercase tracking-[.25em]" style={{ color: current[2] }}>{current[0]}</span></div>
            <h3 className="mt-16 font-serif text-4xl font-black sm:text-6xl">{current[1]}</h3>
            <div className="mt-10 flex flex-wrap gap-2">{collections.map(([name, , color], index) => <button key={name} type="button" onClick={() => setActive(index)} className={`rounded-full border px-4 py-2 text-[10px] font-bold tracking-[.18em] transition ${active === index ? "border-white bg-white text-black" : "border-white/15 text-white/55 hover:border-white/50"}`} style={active === index ? undefined : { color }}>{name}</button>)}</div>
          </div>
        </div>
      </section>

      <section id="story" className="grid min-h-[560px] items-center gap-12 bg-[#030303] px-5 py-24 sm:px-10 lg:grid-cols-2 lg:px-20">
        <div className="relative mx-auto h-[420px] w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_45%,#d4a95f55,transparent_35%),linear-gradient(135deg,#292017,#050505)]"><div className="absolute inset-8 rounded-full border border-dashed border-[#d4a95f66] [animation:spin_80s_linear_infinite]" /><div className="absolute inset-20 rounded-full border border-white/15" /><span className="absolute inset-0 grid place-items-center font-serif text-8xl text-white/10">1884</span></div>
        <div className="max-w-xl"><p className="text-[10px] font-bold uppercase tracking-[.35em] text-[#d4a95f]">Since 1884</p><h2 className="mt-5 font-serif text-5xl font-black leading-[.9] sm:text-7xl">A legacy of perfection.</h2><p className="mt-7 text-sm leading-7 text-white/55">Nascida entre oficinas suíças e o silêncio das montanhas, a Maison Horlogerie transforma cada segundo em uma peça de permanência. O gesto artesanal encontra a precisão contemporânea.</p><a href={whatsappLink("Olá! Quero conhecer um projeto de site como a Maison Horlogerie. Pode me ajudar?")} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#d4a95f] px-5 py-3 text-xs font-black text-black">Falar com a Criare</a></div>
      </section>

      <section className="bg-[#f1eee8] px-5 py-20 text-[#121212] sm:px-10 lg:px-20"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.35em] text-[#9b6b1b]">The journal</p><h2 className="mt-3 font-serif text-5xl font-black">The details matter.</h2></div><button type="button" onClick={() => setGalleryOpen(0)} className="hidden rounded-full border border-black/20 px-4 py-2 text-xs font-bold sm:block">Abrir galeria</button></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{collections.map(([name, , color, image], index) => <button type="button" key={name} onClick={() => setGalleryOpen(index)} className="group text-left"><div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200"><img src={image} alt={name} className="h-full w-full object-contain p-5 transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" /></div><p className="mt-4 text-[10px] font-bold tracking-[.22em]" style={{ color }}>{name}</p></button>)}</div></div></section>

      {galleryOpen !== null && <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-5 backdrop-blur-md"><div className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0b0b0b] p-6 text-white sm:p-10"><button type="button" onClick={() => setGalleryOpen(null)} aria-label="Fechar galeria" className="absolute right-5 top-5"><X /></button><img src={collections[galleryOpen][3]} alt={collections[galleryOpen][0]} className="mx-auto h-72 w-full object-contain sm:h-96" /><p className="text-center text-[10px] font-bold uppercase tracking-[.3em]" style={{ color: collections[galleryOpen][2] }}>{collections[galleryOpen][0]}</p><p className="mt-3 text-center font-serif text-3xl">{collections[galleryOpen][1]}</p><div className="mt-6 flex justify-center gap-3"><button type="button" onClick={() => setGalleryOpen((galleryOpen + 3) % 4)} className="rounded-full border border-white/20 p-3" aria-label="Anterior"><ChevronLeft /></button><button type="button" onClick={() => setGalleryOpen((galleryOpen + 1) % 4)} className="rounded-full border border-white/20 p-3" aria-label="Próximo"><ChevronRight /></button></div></div></div>}
    </div>
  );
}

function RestaurantVisual({ demo }: { demo: PromptDemoSite }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const dishes = ["Wagyu & truffle", "Citrus sea bass", "Forest risotto", "Dark chocolate"];
  const gradients = ["from-[#6f3b28] to-[#17100c]", "from-[#9cc4bb] to-[#1b3937]", "from-[#d4b477] to-[#433322]", "from-[#4b1d35] to-[#0d070b]"];
  const move = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - rect.left) / rect.width - 0.5, y: (event.clientY - rect.top) / rect.height - 0.5 });
  };
  const depth = (amount: number) => ({ transform: `translate3d(${pointer.x * amount}px, ${pointer.y * amount}px, 0)` });

  return <div className="min-h-screen overflow-hidden bg-[#070707] text-white">
    <section onMouseMove={move} onMouseLeave={() => setPointer({ x: 0, y: 0 })} className="relative flex min-h-[680px] items-end overflow-hidden px-5 pb-16 pt-32 sm:px-12 lg:min-h-screen lg:px-24 [perspective:1400px]">
      <div className="absolute -inset-8 bg-cover bg-center opacity-80 transition-transform duration-700 ease-out will-change-transform" style={{ backgroundImage: `url(${demo.media})`, ...depth(-18) }} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/35 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-black/40" />
      <div className="pointer-events-none absolute left-[12%] top-[22%] h-40 w-40 rounded-full border border-[#d9a35f]/25 [animation:prompt-orbit_24s_linear_infinite]" style={depth(-42)} />
      <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-[1fr_390px]">
        <div className="transition-transform duration-500 ease-out will-change-transform" style={depth(-28)}>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.38em] text-[#d9a35f]">{demo.eyebrow}</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-[.95] tracking-[-0.06em] sm:text-7xl">Crafting <em className="text-[#d9a35f]">exceptional</em><br />culinary experiences.</h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-white/60">{demo.description}</p>
          <button type="button" onClick={() => setMenuOpen(true)} className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#d9a35f]/60 px-5 py-3 text-xs font-bold text-[#f4c985] transition hover:bg-[#d9a35f] hover:text-black">Ver menu completo <ArrowUpRight className="h-4 w-4" /></button>
        </div>
        <div className="transition-transform duration-700 ease-out will-change-transform" style={{ ...depth(-65), transformStyle: "preserve-3d" }}>
          <div className="rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-[0_30px_100px_rgba(217,163,95,.18)] backdrop-blur-xl">
            <div className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[1.5rem] bg-[#20130d] p-5">
              <video className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-1000" autoPlay loop muted playsInline src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_food_video.mp4" style={depth(-10)} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
              <div className="relative"><span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#f4c985]">Chef's special</span><h2 className="mt-2 font-serif text-2xl">Truffle Wagyu Ribeye</h2><p className="mt-2 text-xs text-white/60">brasa · manteiga de ervas · vinho tinto</p></div>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute bottom-7 right-8 text-[9px] font-bold uppercase tracking-[.3em] text-white/40">Mova o mouse · explore a profundidade</span>
    </section>
    <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-12 lg:px-24"><div className="mb-8 flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9a35f]">Featured dishes</p><h2 className="mt-3 font-serif text-4xl">A noite começa no prato.</h2></div><button type="button" onClick={() => setMenuOpen(true)} className="hidden text-xs font-bold text-[#d9a35f] sm:block">Abrir menu <ArrowRight className="ml-1 inline h-4 w-4" /></button></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{dishes.map((dish, index) => <article key={dish} className="group rounded-2xl border border-white/10 bg-white/[.04] p-3 transition-transform hover:-translate-y-2"><div className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${gradients[index]}`} /><h3 className="mt-4 font-serif text-xl">{dish}</h3><p className="mt-1 text-xs text-white/45">experiência Basilico · R$ {index + 8}0</p></article>)}</div></section>
    {menuOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-5 backdrop-blur-md"><div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#101010] p-6 sm:p-10"><div className="flex items-center justify-between"><h2 className="font-serif text-4xl">Menu Basilico</h2><button type="button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X /></button></div>{[["Starters", "Carpaccio de beterraba", "R$ 42"], ["Mains", "Truffle Wagyu Ribeye", "R$ 168"], ["Desserts", "Chocolate amaro", "R$ 38"]].map(([group, name, price]) => <div key={group} className="mt-9"><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d9a35f]">{group}</p><div className="mt-3 flex items-end gap-3 border-b border-dashed border-white/20 pb-3"><span className="font-serif text-xl">{name}</span><span className="mb-1 flex-1 border-b border-dashed border-white/20" /><span className="text-sm text-white/60">{price}</span></div></div>)}<a href={whatsappLink("Olá! Quero reservar uma mesa no Basilico. Pode me ajudar?")} target="_blank" rel="noreferrer" className="mt-10 inline-flex rounded-full bg-[#d9a35f] px-5 py-3 text-xs font-black text-black">Reservar uma mesa</a></div></div>}
  </div>;
}

const SODA = {
  can: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/deit_soda2.glb",
  leaf: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/leaves.glb",
  fruit: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/cherry.glb",
  berry: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/blueberry.glb",
  classic: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/Green%20Soda.png",
  zero: "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/Blue%20Soda.png",
};
const SodaModel = "model-viewer" as unknown as React.ElementType;

function SodaVisual({ demo }: { demo: PromptDemoSite }) {
  const [zero, setZero] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (document.querySelector("script[data-soda-model-viewer]")) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
    script.dataset.sodaModelViewer = "true";
    document.head.appendChild(script);
  }, []);
  const move = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - rect.left) / rect.width - .5, y: (event.clientY - rect.top) / rect.height - .5 });
  };
  const depth = (amount: number) => ({ transform: `translate3d(${pointer.x * amount}px, ${pointer.y * amount}px, 0)` });
  const change = (next: boolean) => {
    if (next === zero || switching) return;
    setSwitching(true);
    window.setTimeout(() => { setZero(next); setSwitching(false); }, 900);
  };
  const fruitPositions = ["left-[17%] top-[23%]", "left-[38%] top-[62%]", "right-[15%] top-[27%]", "right-[28%] top-[12%]", "left-[10%] bottom-[15%]", "right-[8%] bottom-[18%]"];
  return <main onMouseMove={move} onMouseLeave={() => setPointer({ x: 0, y: 0 })} className="relative min-h-screen overflow-hidden text-white" style={{ background: `radial-gradient(circle at center, ${zero ? "#0a4770" : "#087b68"} 0%, ${zero ? "#04243d" : "#033d32"} 46%, #010b0d 100%)` }}>
    <div className="pointer-events-none fixed inset-0 z-0 opacity-50" style={depth(-18)}><div className="absolute left-1/2 top-1/2 h-[72vh] w-[72vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 shadow-[0_0_160px_rgba(251,207,232,.12)]" /></div>
    <div className="pointer-events-none fixed inset-0 z-0">{Array.from({ length: 20 }, (_, i) => <span key={i} className="soda-bubble" style={{ left: `${(i * 43) % 100}%`, animationDelay: `${(i % 8) * -.8}s`, animationDuration: `${5 + i % 5}s`, width: `${10 + i % 4 * 6}px`, height: `${10 + i % 4 * 6}px` }} />)}</div>
    <header className="relative z-30 flex items-center justify-between px-5 py-6 sm:px-10 lg:px-16"><a href="/" className="flex items-center gap-2 font-serif text-2xl"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/60">+</span>Soda</a><nav className="hidden gap-1 rounded-full border border-white/20 bg-white/[.08] p-1 backdrop-blur-xl md:flex">{["Home", "Ingredients", "Taste", "Eco", "Reviews"].map((item, i) => <a key={item} href={i ? "#soda-work" : "#soda-home"} className={`rounded-full px-4 py-2 text-[11px] font-medium ${i ? "text-white/65 hover:bg-white/10" : "bg-[#fbcfe8] text-[#011d17]"}`}>{item}</a>)}</nav><a href={whatsappLink("Olá! Quero criar uma experiência 3D Motion como a Soda.")} target="_blank" rel="noreferrer" className="rounded-full bg-black/40 px-5 py-3 text-xs font-bold">Contact Us</a></header>
    <section id="soda-home" className="relative z-10 flex min-h-[calc(100vh-88px)] items-center px-5 pb-12 sm:px-10 lg:px-16"><div className="absolute inset-0 [perspective:1200px]"><div className="pointer-events-none absolute inset-0" style={depth(-35)}>{["left-[12%] top-[12%]", "right-[10%] top-[42%]", "left-[28%] bottom-[9%]"].map((position, i) => <SodaModel key={position} className={`absolute ${position} h-20 w-20 opacity-60`} src={SODA.leaf} camera-orbit={`${i * 55}deg 75deg 105%`} interaction-prompt="none" />)}</div><div className="pointer-events-none absolute inset-0 z-20" style={depth(55)}>{fruitPositions.map((position, i) => <SodaModel key={position} className={`absolute ${position} h-20 w-20 sm:h-32 sm:w-32 drop-shadow-xl`} src={zero ? SODA.berry : SODA.fruit} camera-orbit={`${i * 35}deg 75deg 105%`} interaction-prompt="none" />)}</div><div className={`absolute left-1/2 top-1/2 z-10 flex h-full w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center ${switching ? "soda-can-switch" : "soda-can-float"}`} style={{ ...depth(24), transformStyle: "preserve-3d" }}><SodaModel className="h-[72vh] w-[78vw] max-w-[720px]" src={SODA.can} alt="Diet Soda 3D Model" disable-zoom="true" environment-image="neutral" camera-orbit={`${pointer.x * 40}deg ${90 + pointer.y * 20}deg 380%`} field-of-view="30deg" interaction-prompt="none" style={{ filter: switching ? "blur(7px)" : zero ? "hue-rotate(80deg) saturate(1.3)" : "saturate(1.1)" }} /></div></div><div className="relative z-30 flex w-full items-center justify-between gap-8"><div className="max-w-[430px]" style={depth(-22)}><p className="text-[10px] font-bold uppercase tracking-[.35em] text-white/65">{demo.eyebrow}</p><h1 className="mt-7 font-serif text-7xl leading-[.78] sm:text-8xl lg:text-[9rem]"><span className="text-white/80">Pure</span><br />Zero</h1><p className="mt-7 max-w-sm text-sm leading-7 text-white/70">Unleash o sabor cristalino sem açúcar. Refrescância redefinida em cada bolha.</p><a href="#soda-work" className="mt-8 inline-flex items-center gap-5 rounded-full bg-black/45 py-1 pl-6 pr-1 text-sm font-bold">Shop Now <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fbcfe8] text-2xl text-[#011d17]">+</span></a></div><div className="hidden w-[350px] flex-col items-end gap-8 text-right lg:flex" style={depth(28)}><div className="flex gap-3">{[[false, SODA.classic, "Diet Classic"], [true, SODA.zero, "Zero Lime"]].map(([isZero, image, label]) => <button key={String(label)} type="button" onClick={() => change(isZero as boolean)} className={`group w-32 rounded-[1.7rem] border p-3 pt-14 text-left backdrop-blur-xl ${zero === isZero ? "border-[#fbcfe8] bg-white/[.1]" : "border-white/10 bg-white/[.04]"}`}><img src={image as string} alt={label as string} className="mx-auto -mt-20 h-36 w-full object-contain drop-shadow-xl transition group-hover:-translate-y-3" /><span className="mt-3 block text-[11px] font-bold">{label as string}</span><span className="mt-1 block text-[10px] text-white/60">$2.99</span></button>)}</div><h2 className="font-serif text-6xl leading-[.8] text-white/85">Refreshingly<br /><span className="text-white/65">Clean</span></h2><p className="text-[10px] uppercase tracking-[.3em] text-white/50">Mova o mouse para inclinar a lata<br />Clique em um sabor para transformar o palco</p></div></div></section><section id="soda-work" className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 text-center text-[9px] uppercase tracking-[.3em] text-white/40">{zero ? "Zero Lime · Blue Edition" : "Classic · Original Edition"} · 3D interactive experience</section>
  </main>;
}

function DesignerVisual({ demo }: { demo: PromptDemoSite }) {
  const [stack, setStack] = useState(0);
  const works = ["Identity systems", "Digital products", "Editorial worlds"];
  return <div className="min-h-screen overflow-hidden bg-[#0d1116] text-white"><div className="relative min-h-[720px] px-5 pb-16 pt-32 sm:px-12 lg:px-24"><div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(#fff1_1px,transparent_1px),linear-gradient(90deg,#fff1_1px,transparent_1px)] [background-size:48px_48px]" /><div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_.8fr]"><div><p className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#00df8f]">{demo.eyebrow}</p><h1 className="font-display text-6xl font-black leading-[.86] tracking-[-0.08em] sm:text-8xl">DIGITAL<br /><span className="text-transparent" style={{ WebkitTextStroke: "1px #00df8f" }}>EXPERIENCES</span><span className="text-[#00df8f]">.</span></h1><p className="mt-8 max-w-md text-sm leading-6 text-gray-400">{demo.description}</p><div className="mt-8 flex gap-3"><a href="#work" className="rounded-full bg-[#00df8f] px-5 py-3 text-xs font-black text-[#07120e]">View my work <ArrowRight className="ml-1 inline h-4 w-4" /></a><a href={whatsappLink("Olá! Quero criar um portfólio como o ZEDIAN. Pode me ajudar?")} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-white/70">Contact me</a></div></div><div className="relative mx-auto h-[420px] w-full max-w-[330px] [perspective:1000px]"><div className="absolute -top-14 left-1/2 h-28 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent to-[#00df8f]" /><div draggable onDragEnd={() => setStack((value) => (value + 1) % works.length)} className="absolute inset-0 cursor-grab rounded-[2rem] border border-[#00df8f]/50 bg-gradient-to-br from-[#252c34] to-[#10151b] p-5 shadow-[0_30px_80px_rgba(0,223,143,.16)] transition-transform duration-700 active:cursor-grabbing" style={{ transform: `rotateY(${stack * 8 - 8}deg) rotateZ(${stack * 1.4 - 1}deg)` }}><div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/40"><span>AC / 001</span><span>DRAG ME</span></div><div className="mt-16 grid aspect-square place-items-center rounded-[1.7rem] bg-[radial-gradient(circle_at_45%_35%,#00df8f,#194d44_25%,#0a1011_68%)] text-7xl font-black text-white/85">{String(stack + 1).padStart(2, "0")}</div><div className="mt-5"><p className="font-display text-xl font-black">Zedian.</p><p className="text-xs text-[#00df8f]">Lead UX/UI Designer</p></div></div><button type="button" onClick={() => setStack((value) => (value + 1) % works.length)} className="absolute -bottom-10 left-1/2 -translate-x-1/2 rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Trocar projeto</button></div></div></div><section id="work" className="bg-white px-5 py-20 text-[#0d1116] sm:px-12 lg:px-24"><div className="mx-auto max-w-7xl"><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00a96c]">Recent works</p><h2 className="mt-3 font-display text-5xl font-black tracking-[-0.07em]">Designing with purpose.</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{works.map((work, index) => <article key={work} className="rounded-3xl border border-black/10 bg-[#f5f6f7] p-5 transition-transform hover:-translate-y-2"><div className={`aspect-[4/3] rounded-2xl ${index === 0 ? "bg-[#00df8f]" : index === 1 ? "bg-[#ccd8e2]" : "bg-[#252a31]"}`} /><h3 className="mt-5 font-display text-2xl font-black">{work}</h3><span className="mt-2 inline-flex items-center gap-1 text-xs font-bold">Explore project <ArrowUpRight className="h-3.5 w-3.5" /></span></article>)}</div></div></section></div>;
}

function RealEstateVisual({ demo, luxonn = false }: { demo: PromptDemoSite; luxonn?: boolean }) {
  const cities = luxonn ? ["Dubai", "New York", "Miami"] : ["São Paulo", "Nova York", "Miami"];
  return <div className="min-h-screen bg-[#0b0e14] text-white"><div className="relative flex min-h-[680px] items-center overflow-hidden px-5 py-32 sm:px-12 lg:min-h-screen lg:px-24"><div className="absolute inset-0 bg-cover bg-center opacity-55" style={{ backgroundImage: `url(${luxonn ? "/images/showcases/luxora.webp" : "/images/showcases/aurelia.webp"})` }} />{demo.media && <video className="absolute inset-0 h-full w-full object-cover opacity-25" autoPlay loop muted playsInline src={demo.media} /> }<div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" /><div className="relative mx-auto w-full max-w-7xl"><p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#d4af37]">{demo.eyebrow}</p><h1 className="mt-6 max-w-3xl font-display text-6xl font-black leading-[.9] tracking-[-.08em] sm:text-8xl">{luxonn ? <>LUXURY<br /><span className="text-[#d4af37]">REDEFINED.</span></> : <>Spaces that<br /><span className="text-[#d4af37]">inspire success.</span></>}</h1><p className="mt-7 max-w-md text-sm leading-6 text-white/55">{demo.description}</p><a href="#properties" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-5 py-3 text-xs font-black text-black">Explorar propriedades <ArrowRight className="h-4 w-4" /></a><div className="mt-12 flex max-w-xl gap-3">{[["Location", "Miami Beach"], ["Price", "$ 4.8M"], ["Sq Ft", "3,240"]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-xl"><span className="block text-[9px] uppercase tracking-wider text-white/40">{label}</span><span className="mt-1 block text-xs font-bold">{value}</span></div>)}</div></div></div><section id="properties" className="px-5 py-20 sm:px-12 lg:px-24"><div className="mx-auto max-w-7xl"><div className="mb-8 flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d4af37]">Featured properties</p><h2 className="mt-3 font-display text-4xl font-black">{luxonn ? "A world of addresses." : "Built for what is next."}</h2></div><span className="text-xs text-white/45">03 selected spaces</span></div><div className="grid gap-5 md:grid-cols-3">{cities.map((city, index) => <article key={city} className="group overflow-hidden border border-white/10 bg-[#162032] transition-transform hover:-translate-y-2"><div className={`relative h-64 ${index === 0 ? "bg-gradient-to-br from-[#9c8c77] to-[#293b4c]" : index === 1 ? "bg-gradient-to-br from-[#c9c1b3] to-[#4e5969]" : "bg-gradient-to-br from-[#738f91] to-[#111c27]"}`}><div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-transparent" /></div><div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">{city}</p><h3 className="mt-3 font-display text-2xl font-black">The Meridian {index + 1}</h3><p className="mt-2 text-xs text-white/45">{luxonn ? "Private residence · 4 bedrooms" : "Commercial space · 250,000 sq. ft."}</p><a href={whatsappLink(`Olá! Tenho interesse em um site imobiliário como o ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#d4af37]">View details <ArrowUpRight className="h-3.5 w-3.5" /></a></div></article>)}</div></div></section></div>;
}

function AgencyVisual({ demo }: { demo: PromptDemoSite }) {
  const [active, setActive] = useState(0);
  const projects = ["Noir interface", "Fluid identity", "Orbit system"];

  return (
    <div className="min-h-screen overflow-hidden bg-[#0d0d0d] text-white">
      <div className="relative min-h-[720px] px-5 pb-20 pt-32 sm:px-12 lg:px-24">
        <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_20%_30%,#1e3a8a99,transparent_26%),radial-gradient(circle_at_75%_45%,#8b5cf655,transparent_28%),linear-gradient(135deg,#0d0d0d,#1a1a1a)] [animation:prompt-liquid_14s_ease-in-out_infinite_alternate]" />
        <div className="absolute right-[8%] top-[15%] h-56 w-56 rounded-full border border-white/20 [animation:prompt-orbit_18s_linear_infinite]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-purple-300">{demo.eyebrow}</p>
            <h1 className="mt-7 max-w-4xl font-display text-6xl font-black leading-[.92] tracking-[-.08em] sm:text-8xl">
              We create smart &amp; effective <span className="text-purple-400">digital solutions.</span>
            </h1>
            <p className="mt-8 max-w-lg text-sm leading-6 text-white/55">{demo.description}</p>
            <a href="#work" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-black text-black">
              Ver projetos <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative h-[410px] [perspective:1200px]">
            <div className="absolute inset-0 grid place-items-center">
              <div className="h-64 w-64 rounded-full border border-purple-300/30 bg-purple-500/15 blur-[1px] [box-shadow:0_0_100px_#8b5cf655] [animation:prompt-float_6s_ease-in-out_infinite]" />
              <span className="absolute font-display text-7xl font-black tracking-[-.15em] text-white/80">OY</span>
            </div>
            {projects.map((project, item) => (
              <button
                key={project}
                type="button"
                onClick={() => setActive(item)}
                className="absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/20 bg-white/10 p-4 text-left backdrop-blur-xl transition-all duration-700"
                style={{
                  transform: `translate(-50%,-50%) translateY(${(item - active) * 34}px) scale(${1 - Math.abs(item - active) * 0.07}) rotate(${(item - active) * 3}deg)`,
                  zIndex: 10 - Math.abs(item - active),
                }}
              >
                <span className="text-[9px] font-bold tracking-[.2em] text-purple-300">0{item + 1} · PROJECT</span>
                <span className="mt-12 block font-display text-2xl font-black">{project}</span>
                <span className="mt-3 block text-[10px] text-white/50">Clique para trazer à frente</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="border-y border-white/10 py-4 text-center text-[10px] font-bold uppercase tracking-[.4em] text-white/35 [animation:prompt-marquee_18s_linear_infinite]">
        STRATEGY · DESIGN · DEVELOPMENT · MOTION · STRATEGY · DESIGN · DEVELOPMENT · MOTION
      </div>
      <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-12 lg:px-24">
        <p className="text-[10px] font-bold uppercase tracking-[.3em] text-purple-300">Latest projects</p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {projects.map((title, index) => (
            <article key={title} className={`rounded-3xl p-5 ${index === active ? "bg-purple-500 text-black" : "bg-white/5"}`}>
              <div className="aspect-[4/3] rounded-2xl bg-[linear-gradient(135deg,#8b5cf6,#111827)]" />
              <h3 className="mt-5 font-display text-2xl font-black">{title}</h3>
              <p className="mt-2 text-xs opacity-60">Digital product · 2026</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function TravelVisual({ demo }: { demo: PromptDemoSite }) {
  const [selected, setSelected] = useState<string | null>(null);
  const places = [["Patagônia", "Montanhas, vento e silêncio", "from-[#a9c4c9] to-[#263f4a]"], ["Kyoto", "Ritual, jardim e tempo", "from-[#c4a88d] to-[#4a302a]"], ["Amalfi", "Azul que não termina", "from-[#83b8c9] to-[#17384b]"], ["Namíbia", "Horizonte em movimento", "from-[#d8ad79] to-[#664b32]"]];
  return <div className="min-h-screen bg-[#0a1a14] text-white"><div className="relative flex min-h-[680px] items-center justify-center overflow-hidden px-5 py-32 text-center sm:min-h-screen"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#1a4f36,transparent_50%),linear-gradient(180deg,#0a1a14,#07100d)]" /><div className="absolute left-[15%] top-[25%] h-2 w-2 rounded-full bg-[#ffc857] [animation:prompt-float_4s_ease-in-out_infinite]" /><div className="absolute right-[18%] top-[35%] h-1.5 w-1.5 rounded-full bg-[#ffc857] [animation:prompt-float_5s_ease-in-out_infinite_reverse]" /><div className="relative max-w-4xl"><p className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[.35em] text-[#ffc857]"><Compass className="h-4 w-4" /> {demo.eyebrow}</p><h1 className="mt-8 font-display text-6xl font-black leading-[.9] tracking-[-.08em] sm:text-9xl">Journey beyond<br /><span className="text-[#ffc857]">the ordinary.</span></h1><p className="mx-auto mt-8 max-w-md text-sm leading-6 text-white/55">{demo.description}</p><a href="#destinations" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1a4f36] px-5 py-3 text-xs font-black text-white shadow-[0_0_30px_#ffc85722]">Explorar destinos <ArrowRight className="h-4 w-4" /></a></div></div><section id="destinations" className="bg-white px-5 py-20 text-[#111827] sm:px-12 lg:px-24"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#1a4f36]">Handpicked destinations</p><h2 className="mt-3 font-display text-4xl font-black tracking-[-.05em]">Go somewhere that changes you.</h2></div><span className="hidden text-xs text-black/45 sm:block">04 places to begin</span></div><div className="mt-9 grid auto-rows-[190px] gap-3 sm:grid-cols-2 lg:grid-cols-4">{places.map(([name, desc, gradient], index) => <button type="button" key={name} onClick={() => setSelected(name)} className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-5 text-left text-white shadow-sm transition-transform hover:-translate-y-2 ${index === 0 ? "sm:row-span-2" : index === 3 ? "lg:col-span-2" : ""}`}><div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" /><div className="relative flex h-full flex-col justify-end"><span className="text-[9px] font-bold uppercase tracking-[.25em] opacity-60">0{index + 1} · 2026</span><h3 className="mt-2 font-display text-2xl font-black">{name}</h3><p className="mt-1 max-w-[22ch] text-xs opacity-65">{desc}</p></div></button>)}</div></div></section>{selected && <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5 backdrop-blur-sm"><div className="w-full max-w-lg rounded-3xl bg-white p-7 text-[#111827]"><div className="flex justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#1a4f36]">Destination selected</p><h2 className="mt-2 font-display text-4xl font-black">{selected}</h2></div><button type="button" onClick={() => setSelected(null)} aria-label="Fechar destino"><X /></button></div><p className="mt-5 text-sm leading-6 text-black/60">Montamos um roteiro sob medida, com hospedagem, experiências e o ritmo que faz sentido para você.</p><a href={whatsappLink(`Olá! Quero planejar uma viagem para ${selected}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className="mt-7 inline-flex rounded-full bg-[#1a4f36] px-5 py-3 text-xs font-black text-white">Planejar esta viagem</a></div></div>}</div>;
}

export default function PromptDemo({ slug }: { slug: string }) {
  const demo = PROMPT_DEMOS.find((item) => item.slug === slug);
  if (!demo) return <main className="grid min-h-screen place-items-center bg-black p-6 text-center text-white"><div><h1 className="font-display text-4xl font-black">Demo não encontrada.</h1><a href="/" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-xs font-black text-black">Voltar para Criare</a></div></main>;
  return <main id="home" style={{ backgroundColor: demo.surface, color: demo.text }}>{demo.kind !== "soda" && <PromptNav demo={demo} />}{demo.kind === "watch" && <WatchVisual demo={demo} />}{demo.kind === "restaurant" && <RestaurantVisual demo={demo} />}{demo.kind === "soda" && <SodaVisual demo={demo} />}{demo.kind === "designer" && <DesignerVisual demo={demo} />}{demo.kind === "northline" && <RealEstateVisual demo={demo} />}{demo.kind === "luxonn" && <RealEstateVisual demo={demo} luxonn />}{demo.kind === "agency" && <AgencyVisual demo={demo} />}{demo.kind === "travel" && <TravelVisual demo={demo} />}<footer id="contact" className="border-t border-white/10 bg-black/25 px-5 py-12 text-center text-white sm:px-12"><p className="text-[10px] font-bold uppercase tracking-[.3em] text-white/40">Demo criada dentro da Agência Criare</p><a href={whatsappLink(`Olá! Quero criar um site inspirado no demo ${demo.brand}. Pode me ajudar?`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-black text-white">Falar no WhatsApp <ArrowRight className="h-4 w-4" /></a><a href="/" className="mx-auto mt-7 flex w-fit items-center gap-1 text-[10px] font-bold uppercase tracking-[.2em] text-white/40 hover:text-white">Voltar aos projetos <ExternalLink className="h-3 w-3" /></a></footer></main>;
}
