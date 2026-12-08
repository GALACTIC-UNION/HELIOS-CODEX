import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { ORACLE_NODES, REPOSITORY_MODULES, type RepoModule } from '../data/protocolData';

type CategoryFilter = 'All' | RepoModule['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Core Engine',
  'Security & R&D',
  'Infrastructure',
  'Ecosystem',
];

export function ArchitectureHub() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<RepoModule>(REPOSITORY_MODULES[1]);

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return REPOSITORY_MODULES.filter((mod) => {
      const matchesCat = filter === 'All' || mod.category === filter;
      const matchesSearch =
        !query ||
        mod.name.toLowerCase().includes(query) ||
        mod.role.toLowerCase().includes(query) ||
        mod.summary.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <section id="architecture" className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#78350F] uppercase">
              03 · Monorepo Ecosystem &amp; Oracle Network
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171614] text-balance">
              12-Repository Sovereign Architecture
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#57534E]">
              HELIOS CODEX acts as the coordination hub for 11 specialized GALACTIC-UNION subsystems spanning monetary policy, formal verification, and P2P central bank settlement.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter modules..."
              aria-label="Filter repository modules"
              className="w-full rounded-md border border-[#D6D0C4] bg-white py-2 pr-3 pl-9 text-sm text-[#171614] placeholder:text-[#78716C] focus:border-[#78350F] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-1 rounded-md bg-[#EFECE4] p-1 w-fit">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === category
                  ? 'bg-white text-[#171614] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {filteredModules.length === 0 ? (
              <div className="rounded-lg border border-[#E6E2D8] bg-white p-8 text-center">
                <p className="text-sm font-medium text-[#171614]">
                  No repository modules match &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 cursor-pointer rounded-md border border-[#D6D0C4] bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-[#171614] hover:bg-[#EFECE4]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E6E2D8] overflow-hidden rounded-lg border border-[#E6E2D8] bg-white">
                {filteredModules.map((mod) => {
                  const isSelected = selectedRepo.name === mod.name;
                  return (
                    <button
                      key={mod.name}
                      type="button"
                      onClick={() => setSelectedRepo(mod)}
                      className={`w-full cursor-pointer px-5 py-4 text-left transition-colors ${
                        isSelected ? 'bg-[#F5F2EB]' : 'hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-sm font-semibold text-[#171614]">
                          {mod.name}
                        </span>
                        <span className="text-xs text-[#78716C] whitespace-nowrap shrink-0">
                          {mod.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#57534E]">{mod.role}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-[#E6E2D8] bg-white p-6">
              <p className="text-xs text-[#78716C]">
                {selectedRepo.category} · Active Subsystem
              </p>
              <h3 className="mt-1.5 font-mono text-xl font-semibold text-[#171614]">
                {selectedRepo.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#78350F]">{selectedRepo.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                {selectedRepo.summary}
              </p>

              <div className="mt-5 border-t border-[#E6E2D8] pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#171614] uppercase">
                  Core Capabilities
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-[#44403C]">
                  {selectedRepo.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-[#78350F] shrink-0" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E6E2D8] pt-4">
                <a
                  href={selectedRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78350F] hover:underline"
                >
                  <span>Inspect {selectedRepo.name} on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-[#E6E2D8] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#171614]">
                ATLAS Central Bank Oracle Network (8 Nodes)
              </h3>
              <p className="mt-1 text-xs text-[#57534E]">
                Sovereign reserve and FX reference feeds coordinated by ATLAS.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#E6E2D8] pt-4 text-xs">
                {ORACLE_NODES.map((node) => (
                  <div key={node.code} className="flex items-baseline justify-between gap-2">
                    <span className="font-mono font-semibold text-[#171614]">{node.code}</span>
                    <span className="truncate text-[#57534E]">{node.region}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
