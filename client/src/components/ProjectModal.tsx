import { useEffect } from "react";
import { ArrowUpRight, Building2, CalendarDays, Check, ExternalLink, MessageCircle, X } from "lucide-react";
import type { Project } from "@/data/site";
import { whatsappLink } from "@/data/site";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onRequest: (projectTitle: string) => void;
}

export default function ProjectModal({ project, onClose, onRequest }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const ctaLabel =
    project.type === "video" ? "Assistir Vídeo" : project.type === "artwork" ? "Ver Arte Completa" : "Ver Demo ao Vivo";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-neutral-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-white/10 bg-white shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do projeto"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950/70 text-white backdrop-blur-md transition-colors hover:bg-neutral-950"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
          <img src={project.imageUrl} alt={project.title} className="h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#1430d8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                {project.businessCategory ?? project.category}
              </span>
              <span className="rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                {project.subcategory}
              </span>
            </div>
            <h3 className="font-display text-lg font-extrabold leading-tight text-white sm:text-2xl">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="grid gap-6 p-4 sm:grid-cols-[1.6fr_1fr] sm:p-6">
          <div>
            <p className="text-sm leading-relaxed text-neutral-700">{project.description}</p>

            <h4 className="mt-5 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              O que entregamos
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">{project.metrics}</p>

            <h4 className="mt-5 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Tecnologias &amp; disciplinas
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1 text-[10.5px] font-semibold text-neutral-700"
                >
                  <Check className="h-3 w-3 text-[#1430d8]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-neutral-200 bg-[#fbfbfe] p-4">
            <dl className="space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5 text-[#1430d8]" />
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500">Cliente</dt>
                  <dd className="font-semibold text-neutral-900">{project.client}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5 text-[#1430d8]" />
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500">Ano</dt>
                  <dd className="font-semibold text-neutral-900">{project.year}</dd>
                </div>
              </div>
            </dl>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1430d8] to-[#0075f7] px-4 py-2.5 text-xs font-bold text-white shadow-brand transition-transform hover:scale-[1.02]"
            >
              {ctaLabel}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                onRequest(project.title);
                onClose();
              }}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-800 transition-colors hover:border-[#1430d8]/40 hover:text-[#1430d8]"
            >
              Quero algo assim
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={whatsappLink(`Olá! Estou no site e quero fazer meu site. Pode me ajudar? Vi o projeto ${project.title} e quero algo semelhante.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Falar no WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
