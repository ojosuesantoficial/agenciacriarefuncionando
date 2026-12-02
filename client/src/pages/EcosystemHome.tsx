import { ArrowUpRight, Camera, Code2, Sparkles, TrendingUp } from "lucide-react";

const serviceCards = [
  {
    href: "/sites3d",
    eyebrow: "01 · Experiências Digitais",
    title: "Criamos Sites 3D Motion para você",
    description: "Experiências digitais imersivas que transformam sua marca em uma presença memorável na web.",
    image: "/images/showcases/velora.webp",
    icon: Code2,
    className: "md:col-span-2",
    imageClassName: "aspect-[16/8]",
  },
  {
    href: "/fotosia",
    eyebrow: "02 · Direção Visual",
    title: "Criamos fotos ultrarrealistas com IA",
    description: "Imagens de alto impacto para apresentar seus produtos, sua marca e suas campanhas.",
    image: "/images/ai-styles/000-bal-es-dourados-a841819e.jpeg",
    icon: Camera,
    className: "md:col-span-1",
    imageClassName: "aspect-[4/3]",
  },
  {
    href: "/trafegopago",
    eyebrow: "03 · Performance",
    title: "Escalamos seu negócio com tráfego pago",
    description: "Estratégia, criativos e mídia inteligente para transformar atenção em oportunidades reais.",
    image: "/images/showcases/social-design.jpg",
    icon: TrendingUp,
    className: "md:col-span-1",
    imageClassName: "aspect-[4/3]",
  },
];

export default function EcosystemHome() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#15131b]">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-70">
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-100/70 blur-3xl" />
        <div className="absolute -right-40 bottom-20 h-[28rem] w-[28rem] rounded-full bg-violet-100/70 blur-3xl" />
      </div>

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
        <header className="flex items-center justify-between">
          <a href="/" className="inline-flex items-center gap-3" aria-label="Agência Criare - início">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-[#c7c9d1] bg-white p-1 shadow-[0_8px_25px_rgba(109,40,217,0.16)] sm:h-14 sm:w-14">
              <img src="/images/brand/criare-logo.png" alt="Logo da Agência Criare" className="h-full w-full rounded-full object-cover" />
            </span>
            <span className="leading-tight">
              <strong className="block font-display text-sm font-extrabold tracking-tight sm:text-base">Agência Criare</strong>
              <span className="text-[10px] font-medium text-[#6d28d9] sm:text-xs">Estúdio Digital & Criativo</span>
            </span>
          </a>
          <a href="/sites3d" className="hidden rounded-full border border-[#c7c9d1] bg-white px-4 py-2 text-xs font-bold text-[#6d28d9] shadow-sm transition hover:border-[#6d28d9] hover:shadow-md sm:inline-flex">
            Conheça nossos sites <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </a>
        </header>

        <div className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center py-16 text-center sm:py-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c7c9d1] bg-white/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d28d9] shadow-sm backdrop-blur sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Um ecossistema para fazer sua marca crescer</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.045em] text-[#17131f] sm:text-6xl lg:text-7xl">
            Promovendo soluções para o seu negócio.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Estratégia, criatividade e tecnologia reunidas para transformar sua imagem, atrair clientes e gerar novas oportunidades.
          </p>
        </div>

        <div className="relative z-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6d28d9]">Escolha seu próximo movimento</p>
              <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight sm:text-2xl">Soluções que trabalham juntas.</h2>
            </div>
            <span className="hidden text-right text-xs text-neutral-500 sm:block">Três frentes. Uma visão para o seu negócio.</span>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {serviceCards.map(({ href, eyebrow, title, description, image, icon: Icon, className, imageClassName }) => (
              <a
                key={href}
                href={href}
                className={`group relative overflow-hidden rounded-[1.5rem] border border-[#c7c9d1] bg-white p-2 shadow-[0_16px_50px_rgba(31,20,55,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#6d28d9] hover:shadow-[0_22px_60px_rgba(109,40,217,0.17)] ${className}`}
              >
                <div className={`relative overflow-hidden rounded-[1.1rem] bg-[#eeeaf8] ${imageClassName}`}>
                  <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18121f]/75 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 text-left font-display text-lg font-extrabold leading-tight text-white sm:text-xl">{title}</span>
                </div>
                <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-4 text-left sm:px-4 sm:pb-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#6d28d9]">{eyebrow}</p>
                    <p className="mt-2 max-w-lg text-xs leading-relaxed text-neutral-600 sm:text-sm">{description}</p>
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c7c9d1] text-[#6d28d9] transition group-hover:border-[#6d28d9] group-hover:bg-[#6d28d9] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#d8dae1] pt-5 text-[10px] text-neutral-500 sm:flex-row">
          <span>Agência Criare · Soluções digitais para negócios ambiciosos.</span>
          <span className="text-[#6d28d9]">Sites · Fotos IA · Tráfego Pago</span>
        </footer>
      </section>
    </main>
  );
}
