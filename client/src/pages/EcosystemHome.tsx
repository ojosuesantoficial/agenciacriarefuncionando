import { ArrowUpRight, Sparkles } from "lucide-react";

const serviceCards = [
  {
    href: "/sites3d",
    image: "/images/banners/sites/site-1.png",
  },
  {
    href: "/fotosia",
    image: "/images/banners/sites/site-2.png",
  },
  {
    href: "https://wa.me/5541991278579?text=Ol%C3%A1!%20Estou%20no%20site%20da%20AgenciaCriare%20e%20gostaria%20de%20fazer%20mais%20vendas%20e%20trazer%20mais%20clientes%20para%20meu%20negocio%20com%20o%20*Tr%C3%A1fego%20Pago*%20de%20voc%C3%AAs.%20%20Pode%20me%20ajudar%3F",
    image: "/images/banners/sites/site-3.png",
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
            {serviceCards.map(({ href, image }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group block aspect-[1916/821] overflow-hidden rounded-[1.5rem] shadow-[0_16px_50px_rgba(31,20,55,0.08)] transition duration-300 hover:-translate-y-1"
              >
                <img src={image} alt="Banner do serviço" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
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
