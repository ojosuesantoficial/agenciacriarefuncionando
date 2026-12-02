import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";

export default function StudioSpace() {
  return (
    <section
      id="office"
      className="relative overflow-hidden border-t border-neutral-200/70 bg-white px-4 py-12 text-[#0e0e0e] sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-purple-100/70 blur-[100px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-violet-100/60 blur-[90px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 xl:max-w-[1400px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="order-2 lg:order-1">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#a855f7]" />
            Nossa sede
          </div>
          <h2 className="max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Onde as ideias ganham espaço para acontecer.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            A Agência Criare também é feita de presença. Este é o nosso espaço físico: um ambiente pensado para criar, planejar e transformar a imagem de negócios ambiciosos.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6d28d9]">Por dentro da Criare</p>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Um ponto de encontro entre estratégia, tecnologia, design e criatividade.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6d28d9]">
                <MapPin className="h-3.5 w-3.5" /> Curitiba, Brasil
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                Engenharia local com parcerias e projetos para o mundo inteiro.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-700/20 transition-all hover:bg-[#a855f7] hover:shadow-lg"
          >
            Fale com a nossa equipe
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="order-1 lg:order-2">
          <div className="group relative overflow-hidden rounded-[2rem] border border-purple-100 bg-purple-50 p-2 shadow-[0_24px_70px_rgba(109,40,217,0.16)] sm:p-3">
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[1.7rem] ring-1 ring-inset ring-white/60" />
            <img
              src="/images/brand/criare-studio.jpg"
              alt="Espaço físico da Agência Criare com a logo iluminada e plantas"
              loading="lazy"
              className="aspect-square w-full rounded-[1.5rem] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-full border border-white/30 bg-black/55 px-4 py-2 text-[10px] font-semibold text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
              <span>Agência Criare</span>
              <span className="text-purple-200">Estúdio Digital &amp; Criativo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
