import { useState } from "react";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import ProjectModal from "@/components/ProjectModal";
import Referral from "@/components/Referral";
import ReviewModal from "@/components/ReviewModal";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import StudioSpace from "@/components/StudioSpace";
import Team from "@/components/Team";
import TechMarquee from "@/components/TechMarquee";
import type { Project, Review, Service } from "@/data/site";

interface HomeProps {
  onOpenService: (service: Service) => void;
}

export default function Home({ onOpenService }: HomeProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [newReviews, setNewReviews] = useState<Review[]>([]);
  const [preset, setPreset] = useState<{ service?: string; token?: string; key: number }>({ key: 0 });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const requestQuote = (serviceTitle: string, token?: string) => {
    setPreset({ service: serviceTitle, token, key: Date.now() });
    window.setTimeout(() => scrollTo("contact"), 60);
  };

  return (
    <main>
      <Hero
        onStartProject={() => scrollTo("contact")}
        onViewPortfolio={() => scrollTo("work")}
      />
      <TechMarquee />
      <Services onOpenService={onOpenService} onRequestQuote={(title) => requestQuote(title)} />
      <Portfolio onOpenProject={setProject} />
      <Reviews newReviews={newReviews} onLeaveReview={() => setReviewOpen(true)} />
      <Team />
      <StudioSpace />
      <Referral />
      <FAQ />
      <Contact presetService={preset.service} presetToken={preset.token} presetKey={preset.key} />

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
    </main>
  );
}
