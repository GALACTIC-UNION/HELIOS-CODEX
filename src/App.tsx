import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProtocolSimulator } from './components/ProtocolSimulator';
import { TokenomicsSection } from './components/TokenomicsSection';
import { ArchitectureHub } from './components/ArchitectureHub';
import { SecurityGovernanceSection, SpecDrawer } from './components/SecurityGovernanceSection';

export function App() {
  const [isSpecOpen, setIsSpecOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171614]">
      <Header onOpenSpecDrawer={() => setIsSpecOpen(true)} />

      <main>
        <HeroSection onOpenSpecDrawer={() => setIsSpecOpen(true)} />
        <ProtocolSimulator />
        <TokenomicsSection />
        <ArchitectureHub />
        <SecurityGovernanceSection onOpenSpecDrawer={() => setIsSpecOpen(true)} />
      </main>

      <footer className="border-t border-[#E6E2D8] bg-[#FAF9F6] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#57534E]">
          <div>
            <span className="font-medium text-[#171614]">GALACTIC-UNION · HELIOS CODEX</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>MIT License · Copyright (c) 2026 KOSASIH</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/GALACTIC-UNION/HELIOS-CODEX"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171614] hover:underline"
            >
              GitHub
            </a>
            <a
              href="mailto:contact@galactic-union.org"
              className="hover:text-[#171614] hover:underline"
            >
              contact@galactic-union.org
            </a>
          </div>
        </div>
      </footer>

      <SpecDrawer isOpen={isSpecOpen} onClose={() => setIsSpecOpen(false)} />
    </div>
  );
}

export default App;
