interface LogoMarkProps {
  className?: string;
}

/** Official brand image used in the header and footer. */
export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <span
      className={`${className} relative inline-flex items-center justify-center overflow-hidden rounded-[10px] bg-white shadow-[0_2px_10px_rgba(168,85,247,0.25)] ring-1 ring-slate-300/70`}
      aria-hidden="true"
    >
      <img src="/images/brand/criare-logo.png" alt="" className="h-full w-full object-cover" />
    </span>
  );
}

interface LogoProps {
  theme?: "dark" | "light";
  showStudioLine?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Logo({
  theme = "light",
  showStudioLine = true,
  className = "",
  onClick,
}: LogoProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex select-none items-center gap-2.5 ${className}`}
      aria-label="Agencia Criare"
    >
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10" />
      <span className="flex flex-col items-start leading-tight">
        <span className="flex items-center gap-1 whitespace-nowrap text-[15px] sm:text-base">
          <span className="brand-name-agencia bg-gradient-to-r from-[#a855f7] to-[#6d28d9] bg-clip-text font-extrabold tracking-tight text-transparent">
            Agencia
          </span>
          <span
            className={`font-bold tracking-tight transition-colors ${
                    `brand-name-criare ${theme === "dark" ? "text-white" : "text-[#0e0e0e]"}`
            }`}
          >
            Criare
          </span>
        </span>
        {showStudioLine && (
          <span
            className={`hidden text-[9px] font-medium tracking-wide xs:block sm:text-[10px] ${
              theme === "dark" ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            Estúdio Digital &amp; Criativo
          </span>
        )}
      </span>
    </button>
  );
}
