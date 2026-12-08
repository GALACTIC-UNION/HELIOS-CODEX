import { X, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import {
  RAW_CONTRIBUTING,
  RAW_PROTOCOL_SPEC,
  RAW_SECURITY_POLICY,
  SECURITY_LAYERS,
} from '../data/protocolData';

interface SecurityGovernanceSectionProps {
  onOpenSpecDrawer: () => void;
}

export function SecurityGovernanceSection({ onOpenSpecDrawer }: SecurityGovernanceSectionProps) {
  return (
    <section id="security" className="bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#78350F] uppercase">
              04 · Cryptographic Guarantees &amp; Policy
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171614] text-balance">
              Five-Layer Security Architecture
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#57534E]">
              Designed for $1T+ collateral integrity using post-quantum key primitives, 51-node BFT consensus, and continuous formal verification.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSpecDrawer}
            className="cursor-pointer rounded-md border border-[#D6D0C4] bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#EFECE4] whitespace-nowrap shrink-0"
          >
            View Verbatim Spec
          </button>
        </div>

        <div className="mt-8 divide-y divide-[#E6E2D8] rounded-lg border border-[#E6E2D8] bg-[#FAF9F6]">
          {SECURITY_LAYERS.map((layer) => (
            <div
              key={layer.index}
              className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-12 sm:items-center"
            >
              <div className="flex items-center gap-3 sm:col-span-4">
                <span className="font-mono text-xs font-semibold text-[#78350F] tabular-nums">
                  {layer.index}
                </span>
                <span className="text-sm font-semibold text-[#171614]">{layer.title}</span>
              </div>
              <div className="font-mono text-xs text-[#57534E] sm:col-span-2">{layer.module}</div>
              <p className="text-xs leading-relaxed text-[#44403C] sm:col-span-6">
                {layer.specification}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E6E2D8] bg-[#FAF9F6] px-6 py-5">
          <div>
            <h3 className="text-sm font-semibold text-[#171614]">
              Vulnerability Disclosure &amp; Bug Bounty
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Do not open public GitHub issues for security findings. Report directly to{' '}
              <a
                href="mailto:security@galactic-union.org"
                className="font-mono font-medium text-[#78350F] hover:underline"
              >
                security@galactic-union.org
              </a>{' '}
              (24-hour response SLA).
            </p>
          </div>
          <span className="text-xs font-medium text-[#57534E]">
            MIT License · Conventional Commits
          </span>
        </div>
      </div>
    </section>
  );
}

type DocKey = 'spec' | 'security' | 'contributing';

const DOCS_MAP: Record<DocKey, { filename: string; content: string }> = {
  spec: { filename: 'PROTOCOL_SPEC.md', content: RAW_PROTOCOL_SPEC },
  security: { filename: '.github/SECURITY.md', content: RAW_SECURITY_POLICY },
  contributing: { filename: '.github/CONTRIBUTING.md', content: RAW_CONTRIBUTING },
};

interface SpecDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SpecDrawer({ isOpen, onClose }: SpecDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [activeDoc, setActiveDoc] = useState<DocKey>('spec');

  if (!isOpen) return null;

  const currentDoc = DOCS_MAP[activeDoc];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentDoc.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-drawer-title"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-[#E6E2D8] bg-[#FAF9F6] shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#E6E2D8] bg-white px-6 py-4">
          <div>
            <h2 id="spec-drawer-title" className="font-display text-lg font-semibold text-[#171614]">
              {currentDoc.filename}
            </h2>
            <p className="text-xs text-[#57534E]">
              GALACTIC-UNION/HELIOS-CODEX · Repository Documentation
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-[#D6D0C4] bg-white px-3 py-1.5 text-xs font-medium text-[#171614] hover:bg-[#F5F2EB]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specification drawer"
              className="cursor-pointer rounded-md border border-[#D6D0C4] bg-white p-1.5 text-[#57534E] hover:bg-[#F5F2EB] hover:text-[#171614]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="border-b border-[#E6E2D8] bg-[#FAF9F6] px-6 py-2.5">
          <div className="flex items-center gap-1 rounded-md bg-[#EFECE4] p-1 w-fit" role="tablist" aria-label="Repository documents">
            {(['spec', 'security', 'contributing'] as DocKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeDoc === key}
                onClick={() => {
                  setActiveDoc(key);
                  setCopied(false);
                }}
                className={`cursor-pointer rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeDoc === key
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#57534E] hover:text-[#171614]'
                }`}
              >
                {DOCS_MAP[key].filename}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <pre className="whitespace-pre-wrap rounded-lg border border-[#E6E2D8] bg-white p-5 font-mono text-xs leading-relaxed text-[#171614]">
            {currentDoc.content}
          </pre>
        </div>
      </div>
    </div>
  );
}
