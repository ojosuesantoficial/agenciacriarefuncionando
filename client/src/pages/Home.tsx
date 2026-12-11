import { useState } from "react";
import Contact from "@/components/Contact";
import AIStyleGallery from "@/components/AIStyleGallery";
import AIStyleLeadModal from "@/components/AIStyleLeadModal";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import ProjectModal from "@/components/ProjectModal";
import Referral from "@/components/Referral";
import ReviewModal from "@/components/ReviewModal";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import StudioSpace from "@/components/StudioSpace";
import TechMarquee from "@/components/TechMarquee";
import type { AIStyle } from "@/data/aiStyles";
import { SERVICES, type Project, type Review, type Service } from "@/data/site";

interface HomeProps {
  onOpenService: (service: Service) => void;
  variant?: "sites" | "fotos";
}

export default function Home({ onOpenService, variant = "sites" }: HomeProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [newReviews, setNewReviews] = useState<Review[]>([]);
  const [selectedAIStyle, setSelectedAIStyle] = useState<AIStyle | null>(null);
  const [preset, setPreset] = useState<{ service?: string; token?: string; style?: string; key: number }>({ key: 0 });
  const isFotos = variant === "fotos";
  const visibleServices = isFotos ? SERVICES.filter((service) => ["srv-ai-photos", "srv-3d-videos"].includes(service.id)) : SERVICES.filter((service) => service.id === "srv-3d-sites");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const requestQuote = (serviceTitle: string, token?: string) => {
    setPreset({ service: serviceTitle, token, key: Date.now() });
    window.setTimeout(() => scrollTo("contact"), 60);
  };

  const selectAIStyle = (style: AIStyle) => {
    setPreset({ service: "Fotos Feitas com IA", style: style.name, key: Date.now() });
    setSelectedAIStyle(style);
  };

  return (
    <main className={isFotos ? "site-fotosia" : "site-sites3d"}>
      <Hero
        variant={variant}
        onStartProject={() => scrollTo("contact")}
        onViewPortfolio={() => scrollTo(isFotos ? "ai-photos-gallery" : "work")}
      />
      {!isFotos && <TechMarquee />}
      {!isFotos && <Services services={visibleServices} variant={variant} onOpenService={onOpenService} onRequestQuote={(title) => requestQuote(title)} />}
      {!isFotos && <Portfolio onOpenProject={setProject} />}
      {isFotos && <section id="ai-photos-gallery" className="relative overflow-hidden border-t border-neutral-200/80 bg-[#fbfbfe] px-4 py-10 text-[#0e0e0e] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[300px] w-[340px] -translate-x-1/2 bg-gradient-to-b from-blue-100/60 via-sky-50/40 to-transparent blur-[100px] sm:h-[400px] sm:w-[600px] md:w-[900px]" />
        <div className="mx-auto max-w-7xl xl:max-w-[1400px]">
          <div className="max-w-3xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 sm:text-xs">
              <span>Direção Visual com IA</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0e0e0e] xs:text-3xl sm:text-4xl md:text-5xl">
              Veja também nossas Fotos Feitas com IA:
            </h2>
            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-sm md:text-base">
              Escolha a que mais te agrada!
            </p>
          </div>
          <AIStyleGallery onSelectStyle={selectAIStyle} />
        </div>
      </section>}
      <Reviews newReviews={newReviews} onLeaveReview={() => setReviewOpen(true)} />
      <StudioSpace />
      <Referral />
      <FAQ />
      <Contact presetService={preset.service} presetToken={preset.token} presetStyle={preset.style} presetKey={preset.key} />

      <ProjectModal
        project={project}
        onClose={() => setProject(null)}
        onRequest={(title) => requestQuote(title)}
      />
      <ReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        onSubmit={(review) => setNewReviews((current) => [review, ...current])}
      />
      <AIStyleLeadModal style={selectedAIStyle} onClose={() => setSelectedAIStyle(null)} />
    </main>
  );
}
