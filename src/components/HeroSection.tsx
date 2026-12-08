import { useState } from 'react';
import { ArrowRight, Landmark } from 'lucide-react';
import { HERO_METRICS } from '../data/protocolData';
import heroReserveImg from '../assets/images/helios_sovereign_reserve_1796741817092.jpg';

interface HeroSectionProps {
  onOpenSpecDrawer: () => void;
}

export function HeroSection({ onOpenSpecDrawer }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="overview" className="border-b border-[#E6E2D8] bg-[#FAF9F6] pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#78350F] uppercase">
                Galactic Union · Protocol Specification v1.0
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#171614] text-balance sm:text-5xl">
                The Solar Dollar and the Law Behind the Throne.
              </h1>
              <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-[#44403C] sm:text-lg">
                HELIOS CODEX combines a 200% over-collateralized hybrid sovereign stablecoin with an autonomous RWA tokenization engine. Governed by CODEX token holders and coordinated by ATLAS monetary policy, the protocol bridges institutional real-world reserves with decentralized settlement.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-md bg-[#78350F] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#92400E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
              >
                <span>Open Peg &amp; Mint Simulator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenSpecDrawer}
                className="cursor-pointer inline-flex items-center gap-2 rounded-md border border-[#D6D0C4] bg-white px-5 py-2.5 text-sm font-medium text-[#171614] transition-colors duration-150 hover:border-[#A8A092] hover:bg-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
              >
                Read Full Specification
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full overflow-hidden rounded-lg border border-[#E6E2D8] bg-[#EFECE4]">
              {!imageError ? (
                <img
                  src={heroReserveImg}
                  alt="Monumental sunlit limestone and bronze sovereign reserve atrium representing HELIOS collateral custody"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-72 w-full object-cover lg:h-full lg:min-h-[340px]"
                />
              ) : (
                <div className="flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE4] to-[#E2DDD1] p-8 text-center lg:h-full lg:min-h-[340px]">
                  <Landmark className="h-10 w-10 text-[#78350F]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-medium text-[#171614]">
                    Sovereign RWA Reserve Architecture
                  </p>
                  <p className="mt-1 text-xs text-[#57534E]">
                    40% Real Estate · 30% Gold · 20% T-Bills · 10% Liquid
                  </p>
                </div>
              )}
            </figure>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E6E2D8] rounded-lg border border-[#E6E2D8] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-5">
              <p className="text-xs font-medium text-[#57534E]">{metric.label}</p>
              <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight text-[#171614] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#78716C]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
