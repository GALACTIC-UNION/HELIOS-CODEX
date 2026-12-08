interface HeaderProps {
  onOpenSpecDrawer: () => void;
}

export function Header({ onOpenSpecDrawer }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E2D8] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#overview"
          className="font-display text-lg font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
        >
          HELIOS CODEX
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
          >
            Overview
          </a>
          <a
            href="#simulator"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
          >
            Simulator
          </a>
          <a
            href="#tokenomics"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
          >
            Tokenomics
          </a>
          <a
            href="#architecture"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
          >
            Architecture
          </a>
          <a
            href="#security"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#92400E]"
          >
            Security
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenSpecDrawer}
            className="cursor-pointer rounded-md bg-[#78350F] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#92400E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
          >
            Protocol Spec
          </button>
        </div>
      </div>
    </header>
  );
}
