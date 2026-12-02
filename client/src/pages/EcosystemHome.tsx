import { ArrowUpRight, Camera, Code2, Rocket, Sparkles } from "lucide-react";

const serviceCards = [
  {
    href: "/sites3d",
    eyebrow: "01 · Experiências Digitais",
    title: "Criamos Sites 3D Motion para você",
    description: "Experiências digitais imersivas que transformam sua marca em uma presença memorável na web.",
    image: "/images/banners/user/photo-1.jpg",
    icon: Code2,
    theme: "purple",
    imagePosition: "50% 20%",
  },
  {
    href: "/fotosia",
    eyebrow: "02 · Direção Visual",
    title: "Criamos fotos ultrarrealistas com IA",
    description: "Imagens de alto impacto para apresentar seus produtos, sua marca e suas campanhas.",
    image: "/images/banners/user/photo-2.jpg",
    icon: Camera,
    theme: "blue",
    imagePosition: "50% 35%",
  },
  {
    href: "https://wa.me/5541991278579?text=Ol%C3%A1!%20Estou%20no%20site%20da%20AgenciaCriare%20e%20gostaria%20de%20fazer%20mais%20vendas%20e%20trazer%20mais%20clientes%20para%20meu%20negocio%20com%20o%20*Tr%C3%A1fego%20Pago*%20de%20voc%C3%AAs.%20%20Pode%20me%20ajudar%3F",
    eyebrow: "03 · Performance",
    title: "Escalamos seu negócio com tráfego pago",
    description: "Estratégia, criativos e mídia inteligente para transformar atenção em oportunidades reais.",
    image: "/images/banners/user/photo-3.jpg",
    icon: Rocket,
    theme: "red",
    imagePosition: "50% 48%",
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

          <div className="mx-auto grid max-w-[700px] grid-cols-1 gap-4">
            {serviceCards.map(({ href, eyebrow, title, description, image, icon: Icon, theme, imagePosition }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group relative min-h-[300px] overflow-hidden rounded-[1.5rem] border shadow-[0_16px_50px_rgba(31,20,55,0.08)] transition duration-300 hover:-translate-y-1 ${theme === "purple" ? "border-violet-300 bg-violet-950 hover:border-violet-500" : theme === "blue" ? "border-blue-300 bg-blue-300 hover:border-blue-500" : "border-red-300 bg-red-950 hover:border-red-500"}`}
              >
                <img src={image} alt={title} style={{ objectPosition: imagePosition }} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className={`absolute inset-0 ${theme === "purple" ? "bg-gradient-to-r from-violet-950/85 via-violet-900/35 to-transparent" : theme === "blue" ? "bg-gradient-to-r from-blue-700/65 via-sky-500/25 to-white/30" : "bg-gradient-to-r from-red-950/90 via-red-800/35 to-transparent"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="relative flex min-h-[300px] flex-col justify-between p-5 text-left sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="max-w-xl">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-purple-200">{eyebrow}</p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white drop-shadow-md sm:text-3xl">{title}</h3>
                    <div className="mt-3 flex items-end justify-between gap-4">
                      <p className="max-w-lg text-xs leading-relaxed text-white/80 sm:text-sm">{description}</p>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white transition group-hover:border-white group-hover:bg-white group-hover:text-[#6d28d9]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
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
