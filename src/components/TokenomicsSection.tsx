import { useMemo, useState } from 'react';
import {
  CODEX_DISTRIBUTION,
  CODEX_PARAMETERS,
  FEE_SCHEDULE,
  FIVE_YEAR_TARGETS,
  HELIOS_PARAMETERS,
  REVENUE_DISTRIBUTION,
} from '../data/protocolData';

type TokenTab = 'helios' | 'codex' | 'revenue';

export function TokenomicsSection() {
  const [activeTab, setActiveTab] = useState<TokenTab>('helios');
  const [codexHoldings, setCodexHoldings] = useState<string>('1000000');
  const [heliosSupplyBillions, setHeliosSupplyBillions] = useState<number>(500);

  const votingCalculation = useMemo(() => {
    const raw = Number(codexHoldings.replace(/[^0-9.]/g, ''));
    const valid = Number.isFinite(raw) && raw >= 0 ? raw : 0;
    const linearVotes = valid;
    const quadraticVotes = Math.sqrt(valid);
    return { valid, linearVotes, quadraticVotes };
  }, [codexHoldings]);

  const formatNum = (val: number) =>
    new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);

  return (
    <section id="tokenomics" className="border-b border-[#E6E2D8] bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#78350F] uppercase">
              02 · Dual-Token Monetary System
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171614] text-balance">
              HELIOS Reserve Dollar &amp; CODEX Law Token
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#57534E]">
              Monetary stability and protocol governance are separated into two distinct instruments: elastic yield-bearing HELIOS and fixed-supply deflationary CODEX.
            </p>
          </div>

          <div
            className="flex items-center gap-1 rounded-md bg-[#F3F0EA] p-1"
            role="tablist"
            aria-label="Tokenomics views"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'helios'}
              onClick={() => setActiveTab('helios')}
              className={`cursor-pointer rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'helios'
                  ? 'bg-white text-[#171614] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              HELIOS Parameters
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'codex'}
              onClick={() => setActiveTab('codex')}
              className={`cursor-pointer rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'codex'
                  ? 'bg-white text-[#171614] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              CODEX Distribution
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'revenue'}
              onClick={() => setActiveTab('revenue')}
              className={`cursor-pointer rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'revenue'
                  ? 'bg-white text-[#171614] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              Revenue &amp; Fees
            </button>
          </div>
        </div>

        <div className="mt-8">
          {activeTab === 'helios' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] lg:col-span-7">
                <div className="border-b border-[#E6E2D8] px-6 py-4">
                  <h3 className="text-sm font-semibold text-[#171614]">
                    HELIOS Token — The Solar Dollar
                  </h3>
                </div>
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#E6E2D8]">
                    {HELIOS_PARAMETERS.map((row) => (
                      <tr key={row.parameter} className="hover:bg-[#F3F0EA]/60">
                        <th className="w-40 px-6 py-3.5 font-medium text-[#57534E]">
                          {row.parameter}
                        </th>
                        <td className="px-6 py-3.5 text-[#171614]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-hidden rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] lg:col-span-5">
                <div className="border-b border-[#E6E2D8] px-6 py-4">
                  <h3 className="text-sm font-semibold text-[#171614]">
                    CODEX Token — Governance &amp; Gas
                  </h3>
                </div>
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#E6E2D8]">
                    {CODEX_PARAMETERS.map((row) => (
                      <tr key={row.parameter} className="hover:bg-[#F3F0EA]/60">
                        <th className="w-36 px-6 py-3.5 font-medium text-[#57534E]">
                          {row.parameter}
                        </th>
                        <td className="px-6 py-3.5 font-mono text-xs leading-relaxed text-[#171614] tabular-nums">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'codex' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="overflow-x-auto rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] lg:col-span-8">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E6E2D8] bg-[#F3F0EA] text-xs font-semibold text-[#57534E]">
                    <tr>
                      <th className="px-6 py-3.5">Allocation Category</th>
                      <th className="px-6 py-3.5 text-right">Share</th>
                      <th className="px-6 py-3.5 text-right">Token Amount</th>
                      <th className="px-6 py-3.5">Vesting Schedule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E2D8]">
                    {CODEX_DISTRIBUTION.map((item) => (
                      <tr key={item.category} className="hover:bg-[#F3F0EA]/60">
                        <td className="px-6 py-3.5 font-medium text-[#171614]">{item.category}</td>
                        <td className="px-6 py-3.5 text-right font-mono text-[#171614] tabular-nums">
                          {item.allocationPct}%
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono text-[#171614] tabular-nums">
                          {item.amount}
                        </td>
                        <td className="px-6 py-3.5 text-[#57534E]">{item.vesting}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] p-6 lg:col-span-4">
                <h3 className="text-sm font-semibold text-[#171614]">
                  Quadratic Governance Estimator
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  Standard governance assigns 1 CODEX = 1 vote, applying quadratic scaling to prevent whale concentration on large stakes.
                </p>

                <div className="mt-5">
                  <label htmlFor="codex-holdings-input" className="block text-xs font-medium text-[#57534E]">
                    Staked CODEX Balance
                  </label>
                  <input
                    id="codex-holdings-input"
                    type="number"
                    min={0}
                    step={1000}
                    value={codexHoldings}
                    onChange={(e) => setCodexHoldings(e.target.value)}
                    className="mt-2 w-full rounded-md border border-[#D6D0C4] bg-white px-3.5 py-2 font-mono text-sm text-[#171614] tabular-nums focus:border-[#78350F] focus:outline-none"
                  />
                </div>

                <dl className="mt-5 space-y-3 border-t border-[#E6E2D8] pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-xs text-[#57534E]">Linear Power (1:1)</dt>
                    <dd className="font-mono text-sm font-semibold text-[#171614] tabular-nums">
                      {formatNum(votingCalculation.linearVotes)} votes
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-xs text-[#57534E]">Quadratic Power (√CODEX)</dt>
                    <dd className="font-mono text-sm font-semibold text-[#78350F] tabular-nums">
                      {formatNum(votingCalculation.quadraticVotes)} votes
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="overflow-x-auto rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] lg:col-span-7">
                  <div className="border-b border-[#E6E2D8] px-6 py-4">
                    <h3 className="text-sm font-semibold text-[#171614]">
                      Protocol Fee Schedule (Projected $5B+ Year 5 Revenue at $500B Supply)
                    </h3>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#E6E2D8] bg-[#F3F0EA] text-xs font-semibold text-[#57534E]">
                      <tr>
                        <th className="px-6 py-3">Fee Type</th>
                        <th className="px-6 py-3 text-right">Rate</th>
                        <th className="px-6 py-3">Destination</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E2D8]">
                      {FEE_SCHEDULE.map((fee) => (
                        <tr key={fee.feeType} className="hover:bg-[#F3F0EA]/60">
                          <td className="px-6 py-3.5 font-medium text-[#171614]">{fee.feeType}</td>
                          <td className="px-6 py-3.5 text-right font-mono text-[#171614] tabular-nums">
                            {fee.rate}
                          </td>
                          <td className="px-6 py-3.5 text-[#57534E]">{fee.destination}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] p-6 lg:col-span-5">
                  <h3 className="text-sm font-semibold text-[#171614]">
                    Protocol Revenue Distribution
                  </h3>
                  <p className="mt-1.5 text-xs text-[#57534E]">
                    Net protocol fees route autonomously per Protocol Specification §4.
                  </p>

                  <div className="mt-4 border-t border-[#E6E2D8] pt-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <label htmlFor="supply-projection-slider" className="font-medium text-[#57534E]">
                        Circulating HELIOS Supply
                      </label>
                      <span className="font-mono font-semibold text-[#171614] tabular-nums">
                        ${heliosSupplyBillions}B
                      </span>
                    </div>
                    <input
                      id="supply-projection-slider"
                      type="range"
                      min={50}
                      max={1000}
                      step={50}
                      value={heliosSupplyBillions}
                      onChange={(e) => setHeliosSupplyBillions(Number(e.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#78350F]"
                    />
                    <p className="mt-2 font-mono text-xs text-[#57534E] tabular-nums">
                      Est. Annual Protocol Revenue (1% net capture):{' '}
                      <span className="font-semibold text-[#78350F]">
                        ${(heliosSupplyBillions * 0.01).toFixed(2)}B / yr
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    {REVENUE_DISTRIBUTION.map((item) => {
                      const annualPoolB = heliosSupplyBillions * 0.01 * (item.sharePct / 100);
                      return (
                        <div key={item.recipient}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#171614]">{item.recipient}</span>
                            <span className="font-mono font-semibold text-[#171614] tabular-nums">
                              {item.sharePct}% (${annualPoolB.toFixed(2)}B)
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
                            <div
                              className="h-full bg-[#78350F]"
                              style={{ width: `${item.sharePct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] p-6">
                <h3 className="text-sm font-semibold text-[#171614]">
                  5-Year Protocol Targets
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {FIVE_YEAR_TARGETS.map((item) => (
                    <div key={item.metric} className="border-t border-[#E6E2D8] pt-3">
                      <p className="text-xs text-[#57534E]">{item.metric}</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-[#171614] tabular-nums">
                        {item.target}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
