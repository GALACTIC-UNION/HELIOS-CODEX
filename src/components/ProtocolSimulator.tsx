import { useMemo, useState } from 'react';
import { RotateCcw, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';
import { COLLATERAL_BASKET, PEG_DEFENSE_TIERS } from '../data/protocolData';

type OperationMode = 'mint' | 'burn';

export function ProtocolSimulator() {
  const [mode, setMode] = useState<OperationMode>('mint');
  const [amountInput, setAmountInput] = useState<string>('1000000');
  const [deviationPct, setDeviationPct] = useState<number>(0);

  // Adjustable real-time collateral drift percentages around target basket (40, 30, 20, 10)
  const [weights, setWeights] = useState<Record<string, number>>({
    'real-estate': 40,
    gold: 30,
    tbills: 20,
    liquid: 10,
  });

  const parsedAmount = useMemo(() => {
    const num = Number(amountInput.replace(/[^0-9.]/g, ''));
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }, [amountInput]);

  const mintCalculation = useMemo(() => {
    if (mode === 'mint') {
      // Deposit $200 RWA -> Mint 100 HELIOS (200% collateralized), 0.1% fee split 50% CODEX burn / 50% insurance
      const heliosMinted = parsedAmount / 2;
      const feeUsd = parsedAmount * 0.001;
      return {
        primaryLabel: 'HELIOS Minted',
        primaryValue: heliosMinted,
        collateralRequired: parsedAmount,
        feeUsd,
        codexBurnUsd: feeUsd * 0.5,
        insuranceUsd: feeUsd * 0.5,
      };
    }
    // Burn 100 HELIOS -> Receive $100 RWA, 0.1% fee split 50% CODEX burn / 50% insurance
    const rwaRedeemed = parsedAmount;
    const feeUsd = parsedAmount * 0.001;
    return {
      primaryLabel: 'RWA Redeemed',
      primaryValue: rwaRedeemed,
      collateralRequired: parsedAmount * 2,
      feeUsd,
      codexBurnUsd: feeUsd * 0.5,
      insuranceUsd: feeUsd * 0.5,
    };
  }, [mode, parsedAmount]);

  const absDeviation = Math.abs(deviationPct);
  const simulatedPrice = 1 + deviationPct / 100;

  const activeDefenseTiers = useMemo(() => {
    return PEG_DEFENSE_TIERS.filter((tier) => absDeviation >= tier.triggerPct);
  }, [absDeviation]);

  const totalWeight = Object.values(weights).reduce((acc, val) => acc + val, 0);

  const handleWeightChange = (id: string, nextVal: number) => {
    setWeights((prev) => ({
      ...prev,
      [id]: nextVal,
    }));
  };

  const resetSimulation = () => {
    setMode('mint');
    setAmountInput('1000000');
    setDeviationPct(0);
    setWeights({
      'real-estate': 40,
      gold: 30,
      tbills: 20,
      liquid: 10,
    });
  };

  const formatUsd = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: val < 100 ? 2 : 0,
    }).format(val);

  const formatNumber = (val: number) =>
    new Intl.NumberFormat('en-US', {
      maximumFractionDigits: val < 100 ? 2 : 0,
    }).format(val);

  return (
    <section id="simulator" className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#78350F] uppercase">
              01 · Interactive Protocol Mechanics
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171614] text-balance">
              Mint, Redemption &amp; Peg Defense Simulator
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#57534E]">
              Model HELIOS issuance at the mandatory 200% RWA collateral ratio, inspect basket rebalance thresholds, and test ARCHON automated peg defense triggers.
            </p>
          </div>
          <button
            type="button"
            onClick={resetSimulation}
            className="cursor-pointer inline-flex items-center gap-2 rounded-md border border-[#D6D0C4] bg-white px-3.5 py-2 text-xs font-medium text-[#171614] transition-colors duration-150 hover:bg-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Parameters</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Mint / Burn & Collateral Basket */}
          <div className="rounded-lg border border-[#E6E2D8] bg-white p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2D8] pb-4">
              <h3 className="text-base font-semibold text-[#171614]">
                Mint &amp; Redemption Engine
              </h3>
              <div className="flex items-center gap-1 rounded-md bg-[#F3F0EA] p-1" role="tablist" aria-label="Operation mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'mint'}
                  onClick={() => setMode('mint')}
                  className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mode === 'mint'
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#57534E] hover:text-[#171614]'
                  }`}
                >
                  Mint HELIOS
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'burn'}
                  onClick={() => setMode('burn')}
                  className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mode === 'burn'
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#57534E] hover:text-[#171614]'
                  }`}
                >
                  Burn &amp; Redeem
                </button>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="sim-amount-input" className="block text-xs font-medium text-[#57534E]">
                {mode === 'mint' ? 'RWA Collateral Deposit (USD Value)' : 'HELIOS Tokens to Burn'}
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  id="sim-amount-input"
                  type="number"
                  min={0}
                  step={1000}
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full rounded-md border border-[#D6D0C4] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-sm text-[#171614] tabular-nums focus:border-[#78350F] focus:bg-white focus:outline-none"
                />
                <span className="font-mono text-xs font-medium text-[#57534E] whitespace-nowrap shrink-0">
                  {mode === 'mint' ? 'USD RWA' : 'HELIOS'}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {[200, 10000, 1000000, 50000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmountInput(String(preset))}
                    className="cursor-pointer rounded border border-[#E6E2D8] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs text-[#57534E] tabular-nums transition-colors hover:border-[#C2B9AA] hover:text-[#171614]"
                  >
                    {formatNumber(preset)}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E6E2D8] pt-5">
              <div>
                <dt className="text-xs text-[#57534E]">{mintCalculation.primaryLabel}</dt>
                <dd className="mt-1 font-mono text-lg font-semibold text-[#171614] tabular-nums">
                  {mode === 'mint'
                    ? `${formatNumber(mintCalculation.primaryValue)} HELIOS`
                    : formatUsd(mintCalculation.primaryValue)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">Collateral Ratio Enforced</dt>
                <dd className="mt-1 font-mono text-lg font-semibold text-[#15803D] tabular-nums">
                  200.0%
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">0.1% Protocol Fee · CODEX Burn</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#171614] tabular-nums">
                  {formatUsd(mintCalculation.codexBurnUsd)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#57534E]">0.1% Protocol Fee · Insurance Fund</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#171614] tabular-nums">
                  {formatUsd(mintCalculation.insuranceUsd)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-[#E6E2D8] pt-5">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#171614] uppercase">
                  RWA Collateral Basket Allocation &amp; Drift Monitor
                </h4>
                <span
                  className={`font-mono text-xs font-medium tabular-nums ${
                    totalWeight === 100 ? 'text-[#15803D]' : 'text-[#B45309]'
                  }`}
                >
                  Total: {totalWeight}%
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {COLLATERAL_BASKET.map((asset) => {
                  const current = weights[asset.id] ?? asset.targetPct;
                  const drift = current - asset.targetPct;
                  const needsRebalance = Math.abs(drift) > asset.thresholdPct;
                  const dollarShare = (mintCalculation.collateralRequired * current) / 100;

                  return (
                    <div key={asset.id}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#171614]">{asset.name}</span>
                        <div className="flex items-center gap-3 font-mono tabular-nums">
                          <span className="text-[#57534E]">{formatUsd(dollarShare)}</span>
                          <span
                            className={
                              needsRebalance ? 'font-semibold text-[#B91C1C]' : 'text-[#171614]'
                            }
                          >
                            {current}% (Target {asset.targetPct}% ±{asset.thresholdPct}%)
                          </span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={70}
                        step={1}
                        aria-label={`${asset.name} allocation percentage`}
                        value={current}
                        onChange={(e) => handleWeightChange(asset.id, Number(e.target.value))}
                        className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#78350F]"
                      />
                      {needsRebalance && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                          Drift of {drift > 0 ? `+${drift}%` : `${drift}%`} exceeds ±{asset.thresholdPct}% threshold — ATLAS automatic rebalance triggered.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Peg Defense Cascade Simulator */}
          <div className="rounded-lg border border-[#E6E2D8] bg-white p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2D8] pb-4">
              <h3 className="text-base font-semibold text-[#171614]">
                ARCHON Peg Defense Cascade
              </h3>
              <span className="font-mono text-xs font-medium text-[#57534E] tabular-nums">
                Peg: $1.0000 USD
              </span>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="peg-deviation-slider" className="text-xs font-medium text-[#57534E]">
                  Simulated Market Price Deviation
                </label>
                <div className="font-mono text-sm font-semibold text-[#171614] tabular-nums">
                  ${simulatedPrice.toFixed(4)} ({deviationPct > 0 ? `+${deviationPct.toFixed(1)}%` : `${deviationPct.toFixed(1)}%`})
                </div>
              </div>
              <input
                id="peg-deviation-slider"
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={deviationPct}
                onChange={(e) => setDeviationPct(Number(e.target.value))}
                className="mt-3 h-1.5 w-full cursor-pointer accent-[#78350F]"
              />
              <div className="mt-2 flex flex-wrap justify-between gap-2">
                {[-2.1, -1.2, -0.6, -0.3, 0, 0.5, 1.0, 2.0].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDeviationPct(val)}
                    className={`cursor-pointer rounded border px-2 py-1 font-mono text-xs tabular-nums transition-colors ${
                      deviationPct === val
                        ? 'border-[#78350F] bg-[#78350F] text-white'
                        : 'border-[#E6E2D8] bg-[#FAF9F6] text-[#57534E] hover:text-[#171614]'
                    }`}
                  >
                    {val > 0 ? `+${val}%` : `${val}%`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-md border border-[#E6E2D8] bg-[#FAF9F6] p-4">
              <div className="flex items-center gap-2.5">
                {activeDefenseTiers.length === 0 ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#171614]">
                      Nominal Equilibrium (Within ±0.3% Band)
                    </span>
                  </>
                ) : absDeviation >= 2.0 ? (
                  <>
                    <ShieldAlert className="h-4 w-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#B91C1C]">
                      Emergency Governance Escalation ({activeDefenseTiers.length} Defense Tiers Active)
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-[#B45309] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#92400E]">
                      Active Stabilization ({activeDefenseTiers.length} Defense {activeDefenseTiers.length === 1 ? 'Tier' : 'Tiers'} Engaged)
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                {activeDefenseTiers.length === 0
                  ? 'HELIOS trades within standard oracle tolerance. ATLAS monitors liquidity depth with zero intervention required.'
                  : activeDefenseTiers[activeDefenseTiers.length - 1].action}
              </p>
            </div>

            <div className="mt-5 divide-y divide-[#E6E2D8] border-t border-[#E6E2D8]">
              {PEG_DEFENSE_TIERS.map((tier) => {
                const isTriggered = absDeviation >= tier.triggerPct;
                return (
                  <div
                    key={tier.level}
                    className={`py-3.5 transition-opacity duration-150 ${
                      isTriggered ? 'opacity-100' : 'opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#171614] tabular-nums">
                          ±{tier.triggerPct.toFixed(1)}%
                        </span>
                        <span className="text-xs text-[#78716C]" aria-hidden="true">·</span>
                        <span className="text-sm font-medium text-[#171614]">{tier.title}</span>
                      </div>
                      <span
                        className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                          isTriggered ? 'text-[#78350F]' : 'text-[#78716C]'
                        }`}
                      >
                        {isTriggered ? 'Triggered' : 'Standby'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#57534E]">
                      {tier.controller} — {tier.action}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
