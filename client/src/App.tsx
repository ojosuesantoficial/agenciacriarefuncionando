import { useCallback, useState } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import EcosystemHome from "@/pages/EcosystemHome";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProjectModal from "@/components/ProjectModal";
import WhatsAppFab from "@/components/WhatsAppFab";
import Home from "@/pages/Home";
import InternalDemo from "@/pages/InternalDemo";
import NotFound from "@/pages/NotFound";
import PromptDemo from "@/pages/PromptDemo";
import ServiceDetail from "@/pages/ServiceDetail";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SERVICES, type Project, type Service } from "@/data/site";

function getTokenFromUrl() {
  if (typeof window === "undefined") return undefined;
  return new URLSearchParams(window.location.search).get("token") ?? undefined;
}

type SiteVariant = "sites" | "fotos";

function ServicePage({ id, variant }: { id: string; variant: SiteVariant }) {
  const [, navigate] = useLocation();
  const [project, setProject] = useState<Project | null>(null);
  const [presetToken] = useState<string | undefined>(getTokenFromUrl);

  const allowedIds = variant === "fotos" ? ["srv-ai-photos", "srv-3d-videos"] : ["srv-3d-sites"];
  const availableServices = SERVICES.filter((item) => allowedIds.includes(item.id));
  const service = SERVICES.find((item) => item.id === id && allowedIds.includes(item.id));

  if (!service) return <NotFound />;

  return (
    <>
      <ServiceDetail
        service={service}
        availableServices={availableServices}
        onBack={() => {
          navigate(variant === "fotos" ? "/fotosia" : "/sites3d");
          window.setTimeout(() => {
            document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }}
        onOpenService={(next: Service) => {
          if (!allowedIds.includes(next.id)) return;
          navigate(`/servico/${next.id}?site=${variant}`);
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
        onOpenProject={setProject}
        presetToken={presetToken}
        presetKey={0}
      />
      <ProjectModal
        project={project}
        onClose={() => setProject(null)}
        onRequest={() => {
          window.setTimeout(() => {
            document.getElementById("service-inquiry-section")?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }}
      />
    </>
  );
}

function Layout({ children, isServicePage, variant = "sites" }: { children: React.ReactNode; isServicePage: boolean; variant?: SiteVariant }) {
  const [, navigate] = useLocation();

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (isServicePage) {
        navigate(variant === "fotos" ? "/fotosia" : "/sites3d");
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [isServicePage, navigate],
  );

  const goHome = useCallback(() => {
    navigate(variant === "fotos" ? "/fotosia" : "/sites3d");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [navigate, variant]);

  return (
    <div className={variant === "fotos" ? "site-fotosia" : "site-sites3d"}>
      <Header isServicePage={isServicePage} variant={variant} siteLabel={variant === "fotos" ? "Agencia Criare / Fotos IA" : "Agencia Criare / Sites"} onNavigate={handleNavigate} onHome={goHome} />
      {children}
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function HomePage({ variant = "sites" }: { variant?: SiteVariant }) {
  const [, navigate] = useLocation();

  return (
    <Layout isServicePage={false} variant={variant}>
      <Home
        variant={variant}
        onOpenService={(service) => {
          navigate(`/servico/${service.id}?site=${variant}`);
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
      />
    </Layout>
  );
}

function EcosystemRoute() {
  return <EcosystemHome />;
}

function EcosystemPlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-16 text-center text-[#15131b]">
      <section className="max-w-xl rounded-[2rem] border border-[#c7c9d1] bg-white p-8 shadow-[0_20px_70px_rgba(109,40,217,0.1)] sm:p-12">
        <img src="/images/brand/criare-logo.png" alt="Agência Criare" className="mx-auto h-16 w-16 rounded-full border-2 border-[#c7c9d1] p-1" />
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#6d28d9]">Agência Criare</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">{description}</p>
        <a href="/" className="mt-7 inline-flex rounded-full bg-[#6d28d9] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#a855f7]">Voltar ao ecossistema</a>
      </section>
    </main>
  );
}

function FotosIARoute() {
  return <EcosystemPlaceholder title="Fotos Feitas com IA" description="Este espaço está preparado para receber o novo subsistema de Fotos Feitas com IA. O link final será conectado aqui quando o projeto estiver concluído." />;
}

function TrafegoPagoRoute() {
  return <EcosystemPlaceholder title="Tráfego Pago" description="Este espaço está preparado para receber o novo subsistema de Gestão de Tráfego Pago. O link final será conectado aqui quando o projeto estiver concluído." />;
}

function ServiceRoute({ params }: { params: { id: string } }) {
  const query = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const variant: SiteVariant = query?.get("site") === "fotos" ? "fotos" : "sites";
  return (
    <Layout isServicePage variant={variant}>
      <ServicePage id={params.id} variant={variant} />
    </Layout>
  );
}

function DemoRoute({ params }: { params: { slug: string } }) {
  return <InternalDemo slug={params.slug} />;
}

function PromptDemoRoute({ params }: { params: { slug: string } }) {
  return <PromptDemo slug={params.slug} />;
}

function NotFoundPage() {
  return (
    <Layout isServicePage>
      <NotFound />
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Switch>
            <Route path="/" component={EcosystemRoute} />
            <Route path="/sites3d" component={() => <HomePage variant="sites" />} />
            <Route path="/fotosia" component={() => <HomePage variant="fotos" />} />
            <Route path="/trafegopago" component={TrafegoPagoRoute} />
            <Route path="/demo/prompt/:slug" component={PromptDemoRoute} />
            <Route path="/demo/:slug" component={DemoRoute} />
            <Route path="/servico/:id" component={ServiceRoute} />
            <Route path="/404" component={NotFoundPage} />
            <Route component={NotFoundPage} />
          </Switch>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
