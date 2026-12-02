interface LogoMarkProps {
  className?: string;
}

/** Monogram used in the header, footer and favicon. */
export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <span
      className={`${className} relative inline-flex items-center justify-center overflow-hidden rounded-[10px] bg-white shadow-[0_2px_10px_rgba(168,85,247,0.25)] ring-1 ring-slate-300/70`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-full w-full">
        <defs>
          <linearGradient id="criare-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
        <path
          d="M20 7.5 31.5 32h-5.6l-2.2-5.2h-7.4L14.1 32H8.5L20 7.5Zm0 8.6-2.3 6.1h4.6L20 16.1Z"
          fill="url(#criare-mark)"
        />
        <path
          d="M28.6 8.4a12.8 12.8 0 0 1 2.1 6.4"
          stroke="#a855f7"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
      </svg>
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
          <span className="bg-gradient-to-r from-[#a855f7] to-[#6d28d9] bg-clip-text font-extrabold tracking-tight text-transparent">
            Agencia
          </span>
          <span
            className={`font-bold tracking-tight transition-colors ${
              theme === "dark" ? "text-white" : "text-[#0e0e0e]"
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
