import { useCallback, useState } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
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

function ServicePage({ id }: { id: string }) {
  const [, navigate] = useLocation();
  const [project, setProject] = useState<Project | null>(null);
  const [presetToken] = useState<string | undefined>(getTokenFromUrl);

  const service = SERVICES.find((item) => item.id === id);

  if (!service) return <NotFound />;

  return (
    <>
      <ServiceDetail
        service={service}
        onBack={() => {
          navigate("/");
          window.setTimeout(() => {
            document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }}
        onOpenService={(next: Service) => {
          navigate(`/servico/${next.id}`);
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

function Layout({ children, isServicePage }: { children: React.ReactNode; isServicePage: boolean }) {
  const [, navigate] = useLocation();

  const handleNavigate = useCallback(
    (sectionId: string) => {
      if (isServicePage) {
        navigate("/");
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
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [navigate]);

  return (
    <>
      <Header isServicePage={isServicePage} onNavigate={handleNavigate} onHome={goHome} />
      {children}
      <Footer />
      <WhatsAppFab />
    </>
  );
}

function HomePage() {
  const [, navigate] = useLocation();

  return (
    <Layout isServicePage={false}>
      <Home
        onOpenService={(service) => {
          navigate(`/servico/${service.id}`);
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
      />
    </Layout>
  );
}

function ServiceRoute({ params }: { params: { id: string } }) {
  return (
    <Layout isServicePage>
      <ServicePage id={params.id} />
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
            <Route path="/" component={HomePage} />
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
