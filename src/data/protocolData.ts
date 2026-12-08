export interface CollateralAsset {
  id: string;
  name: string;
  targetPct: number;
  thresholdPct: number;
  description: string;
}

export interface DefenseTier {
  level: string;
  triggerPct: number;
  title: string;
  controller: string;
  action: string;
}

export interface RepoModule {
  name: string;
  shortName: string;
  role: string;
  category: 'Core Engine' | 'Security & R&D' | 'Infrastructure' | 'Ecosystem';
  url: string;
  summary: string;
  capabilities: string[];
}

export interface CodexAllocation {
  category: string;
  allocationPct: number;
  amount: string;
  vesting: string;
}

export interface FeeScheduleItem {
  feeType: string;
  rate: string;
  destination: string;
}

export interface SecurityLayer {
  index: string;
  title: string;
  module: string;
  specification: string;
}

export const HERO_METRICS = [
  { label: 'Target Peg', value: '1 HELIOS = 1 USD', context: 'Hybrid stablecoin unit of account' },
  { label: 'Collateralization', value: '200% RWA', context: 'Over-collateralized multi-asset basket' },
  { label: 'CODEX Fixed Supply', value: '1,000B', context: 'Deflationary governance & gas token' },
  { label: 'Year 5 Target Supply', value: '$500B – $1T', context: '$10T sovereign market capture' },
];

export const COLLATERAL_BASKET: CollateralAsset[] = [
  {
    id: 'real-estate',
    name: 'Real Estate (tokenized)',
    targetPct: 40,
    thresholdPct: 5,
    description: 'Commercial and institutional sovereign real estate fractionalized via ERC-3643.',
  },
  {
    id: 'gold',
    name: 'Gold (physical + tokenized)',
    targetPct: 30,
    thresholdPct: 3,
    description: 'Audited bullion reserves verified via VULCAN cryptographic proof-of-reserves.',
  },
  {
    id: 'tbills',
    name: 'T-Bills / Sovereign Credit',
    targetPct: 20,
    thresholdPct: 2,
    description: 'Short-duration sovereign debt and treasury credit generating baseline yield.',
  },
  {
    id: 'liquid',
    name: 'Liquid (stablecoins, cash)',
    targetPct: 10,
    thresholdPct: 1,
    description: 'Instant settlement liquidity buffer supporting redemptions and peg operations.',
  },
];

export const PEG_DEFENSE_TIERS: DefenseTier[] = [
  {
    level: 'Tier 0 · Alert',
    triggerPct: 0.3,
    title: 'ATLAS Alert & ARCHON Armed',
    controller: 'ATLAS / ARCHON',
    action: 'Monetary AGI detects ±0.3% deviation across oracle feeds and arms autonomous stabilization modules.',
  },
  {
    level: 'Tier 1 · Flash Liquidity',
    triggerPct: 0.5,
    title: 'L1 Arbitrage Bots Deployed',
    controller: 'ARCHON L1',
    action: 'Deploys up to $10B flash liquidity across markets to absorb supply-demand imbalances at ±0.5%.',
  },
  {
    level: 'Tier 2 · Structural Defense',
    triggerPct: 1.0,
    title: 'Collateral Rebalance & Tx Throttle',
    controller: 'ATLAS L2 + ARCHON L3',
    action: 'Executes L2 collateral rebalance, activates L3 transaction throttling, and engages the $500M Insurance Fund.',
  },
  {
    level: 'Tier 3 · Sovereign Override',
    triggerPct: 2.0,
    title: 'CODEX Emergency Governance Vote',
    controller: 'CODEX Governance',
    action: 'Convenes emergency committee vote by CODEX token holders for human-verified protocol intervention.',
  },
];

export const HELIOS_PARAMETERS = [
  { parameter: 'Type', value: 'Hybrid Stablecoin + Yield-Bearing RWA Token' },
  { parameter: 'Peg', value: '1 HELIOS = 1 USD' },
  { parameter: 'Collateral', value: '200% over-collateralized RWA basket' },
  { parameter: 'Backing', value: '40% Real Estate · 30% Gold · 20% T-Bills/Credit · 10% Liquid' },
  { parameter: 'Supply', value: 'Elastic, controlled by ATLAS AGI' },
  { parameter: 'Yield', value: '4–8% APY from RWA cashflow + protocol fees' },
  { parameter: 'Utility', value: 'Unit of account, payments, reserve asset, DeFi collateral' },
];

export const CODEX_PARAMETERS = [
  { parameter: 'Type', value: 'Governance + Gas + Value Accrual' },
  { parameter: 'Total Supply', value: '1,000,000,000,000 CODEX (fixed)' },
  { parameter: 'Initial Supply', value: '100,000,000,000 CODEX (10%)' },
  { parameter: 'Supply Model', value: 'Deflationary: 50% protocol fees burned' },
  { parameter: 'Utility', value: 'Governance, protocol gas, ARCHON/ATLAS access, 20% revenue share stake' },
];

export const CODEX_DISTRIBUTION: CodexAllocation[] = [
  { category: 'Ecosystem Rewards', allocationPct: 30, amount: '300B CODEX', vesting: '60-month linear' },
  { category: 'Foundation / Treasury', allocationPct: 20, amount: '200B CODEX', vesting: '60-month linear' },
  { category: 'Public Sale', allocationPct: 20, amount: '200B CODEX', vesting: 'TGE + 24 months' },
  { category: 'Team', allocationPct: 12, amount: '120B CODEX', vesting: '48-month cliff' },
  { category: 'Sovereign Partners', allocationPct: 10, amount: '100B CODEX', vesting: '36-month linear' },
  { category: 'Airdrop', allocationPct: 8, amount: '80B CODEX', vesting: 'TGE + quarterly' },
];

export const FEE_SCHEDULE: FeeScheduleItem[] = [
  { feeType: 'Mint / Burn Fee', rate: '0.10%', destination: '50% CODEX burn · 50% insurance' },
  { feeType: 'Trading Fee', rate: '0.20%', destination: 'Protocol revenue' },
  { feeType: 'Asset Creation', rate: '0.30% one-time', destination: 'Protocol revenue' },
  { feeType: 'AI Premium', rate: '0.10%', destination: 'ARCHON / ATLAS access' },
  { feeType: 'Sovereign Settlement', rate: '0.01%', destination: 'Protocol revenue' },
  { feeType: 'Collateral Yield', rate: '5.00% APY avg', destination: '80% HELIOS stakers · 20% protocol' },
];

export const REVENUE_DISTRIBUTION = [
  { recipient: 'HELIOS Stakers (Yield)', sharePct: 50 },
  { recipient: 'CODEX Burn (Deflationary)', sharePct: 30 },
  { recipient: 'Protocol Treasury', sharePct: 15 },
  { recipient: 'Insurance Fund', sharePct: 5 },
];

export const REPOSITORY_MODULES: RepoModule[] = [
  {
    name: 'HELIOS-CODEX',
    shortName: 'CODEX Hub',
    role: 'Monorepo hub, protocol spec, governance',
    category: 'Core Engine',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-CODEX',
    summary: 'Central protocol specification, dual-token governance rules, and architectural coordination.',
    capabilities: ['Protocol Specification v1.0', 'CODEX Governance Rules', '5-Year Economic Targets'],
  },
  {
    name: 'HELIOS-ATLAS',
    shortName: 'ATLAS',
    role: 'Monetary AGI Controller',
    category: 'Core Engine',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-ATLAS',
    summary: 'Autonomous monetary policy controller managing elastic HELIOS supply, collateral ratios, and peg defense.',
    capabilities: ['Collateral Manager ($1T+ RWA basket)', 'Mint/Burn Engine (0.01s latency)', 'Peg Defense (trigger at ±0.3%)', 'Central Bank Oracle Network (8 nodes)'],
  },
  {
    name: 'HELIOS-ARCHON',
    shortName: 'ARCHON',
    role: 'Autonomous Orchestration & Stability Engine',
    category: 'Core Engine',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-ARCHON',
    summary: 'Three-layer stabilization engine protecting dollar parity using flash liquidity, rebalancing, and BFT consensus.',
    capabilities: ['L1: Arbitrage Bots ($10B flash liquidity)', 'L2: Collateral Rebalance via ATLAS', 'L3: Tx Throttle + Insurance Fund ($500M)', 'BFT Consensus (51 nodes, 5-layer redundancy)'],
  },
  {
    name: 'HELIOS-VULCAN',
    shortName: 'VULCAN',
    role: 'Quantum-Collateral Verification',
    category: 'Security & R&D',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-VULCAN',
    summary: 'Post-quantum security layer delivering sub-millisecond counterfeit verification and hourly zk-proofs.',
    capabilities: ['Post-Quantum Cryptography', 'zk-Proof Proof-of-Reserves', 'Counterfeit Detection (0.001s)'],
  },
  {
    name: 'HELIOS-ORACULUM',
    shortName: 'ORACULUM',
    role: 'R&D Self-Evolution AGI Engine',
    category: 'Security & R&D',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-ORACULUM',
    summary: 'Continuous research and formal verification engine analyzing academic literature and proposing upgrades.',
    capabilities: ['Paper Ingestion (1000+/day)', 'Formal Verification Engine', 'Auto-Patch Deployment'],
  },
  {
    name: 'HELIOS-DAEDALUS',
    shortName: 'DAEDALUS',
    role: 'Smart Contract Deployment Engine',
    category: 'Security & R&D',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-DAEDALUS',
    summary: 'Zero-downtime contract operations with formal verification and adversarial fuzzing before upgrades.',
    capabilities: ['Zero-Downtime Upgrades', 'Self-Healing Architecture', 'Adversarial Fuzzing'],
  },
  {
    name: 'HELIOS-VISUALIA',
    shortName: 'VISUALIA',
    role: 'God Mode Dashboard',
    category: 'Infrastructure',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-VISUALIA',
    summary: 'Geopolitical command interface for sovereign operators, liquidity telemetry, and regulatory reporting.',
    capabilities: ['3D Geospatial Money Flow', 'Role-Adaptive UI', 'Regulatory Report Generator'],
  },
  {
    name: 'HELIOS-SNP',
    shortName: 'SNP',
    role: 'Sovereign Network Protocol',
    category: 'Infrastructure',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-SNP',
    summary: 'Peer-to-peer central bank settlement layer enabling atomic cross-chain transfers without SWIFT.',
    capabilities: ['Cross-Chain Bridges (50+ chains)', 'Atomic Settlement', 'Central Bank P2P Layer'],
  },
  {
    name: 'HELIOS-TOKENIZATION',
    shortName: 'TOKENIZATION',
    role: 'Asset Tokenization Engine',
    category: 'Infrastructure',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-TOKENIZATION',
    summary: 'Institutional RWA fractionalization engine supporting 8+ asset classes with ERC-3643 compliance.',
    capabilities: ['ERC-3643 Compliant', '8+ Asset Classes', 'Fractional Ownership Protocol'],
  },
  {
    name: 'HELIOS-CONTRACTS',
    shortName: 'CONTRACTS',
    role: 'Core Smart Contracts',
    category: 'Ecosystem',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-CONTRACTS',
    summary: 'On-chain smart contract primitives for HELIOS minting, CODEX governance, and vault accounting.',
    capabilities: ['HELIOS Stablecoin Core', 'CODEX Governance Vaults', 'ERC-3643 Permissioned Registry'],
  },
  {
    name: 'HELIOS-SDK',
    shortName: 'SDK',
    role: 'Developer SDK',
    category: 'Ecosystem',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-SDK',
    summary: 'Programmatic integration toolkit for institutional desks, treasury managers, and DeFi protocols.',
    capabilities: ['Mint & Redemption Client', 'zk-Reserve Verifier', 'Oracle Feed Bindings'],
  },
  {
    name: 'HELIOS-DOCS',
    shortName: 'DOCS',
    role: 'Documentation & Whitepaper',
    category: 'Ecosystem',
    url: 'https://github.com/GALACTIC-UNION/HELIOS-DOCS',
    summary: 'Technical whitepaper, integration guides, and institutional compliance documentation.',
    capabilities: ['Protocol Whitepaper', 'Central Bank Onboarding Guide', 'API Reference'],
  },
];

export const ORACLE_NODES = [
  { code: 'ECB', name: 'European Central Bank', region: 'Eurozone' },
  { code: 'PBOC', name: "People's Bank of China", region: 'East Asia' },
  { code: 'RBI', name: 'Reserve Bank of India', region: 'South Asia' },
  { code: 'SAMA', name: 'Saudi Central Bank', region: 'Middle East' },
  { code: 'BCB', name: 'Central Bank of Brazil', region: 'South America' },
  { code: 'SARB', name: 'South African Reserve Bank', region: 'Southern Africa' },
  { code: 'BOJ', name: 'Bank of Japan', region: 'East Asia' },
  { code: 'RBNZ', name: 'Reserve Bank of New Zealand', region: 'Oceania' },
];

export const SECURITY_LAYERS: SecurityLayer[] = [
  {
    index: '01',
    title: 'Post-Quantum Cryptography',
    module: 'HELIOS-VULCAN',
    specification: 'Applied across all key operations and sovereign custody handshakes to resist quantum decryption.',
  },
  {
    index: '02',
    title: '51-Node BFT Consensus',
    module: 'HELIOS-ARCHON',
    specification: 'Byzantine Fault Tolerant network with 5-layer redundancy tolerating up to 17 faulty nodes.',
  },
  {
    index: '03',
    title: 'Hourly zk-SNARK Proof-of-Reserves',
    module: 'HELIOS-VULCAN',
    specification: 'Real-time cryptographic audit trail published every hour without exposing sensitive sovereign holdings.',
  },
  {
    index: '04',
    title: 'Formal Verification Pipeline',
    module: 'HELIOS-DAEDALUS',
    specification: 'Mathematical verification of all deployed smart contracts with zero-downtime upgrade paths.',
  },
  {
    index: '05',
    title: 'Continuous Adversarial Fuzzing',
    module: 'HELIOS-ORACULUM',
    specification: 'Automated stress-testing and self-evolution simulation executed against every proposed protocol upgrade.',
  },
];

export const RAW_PROTOCOL_SPEC = `# HELIOS CODEX Protocol Specification v1.0

## 1. Stablecoin Mechanics

### Minting
Deposit $200 RWA → ATLAS verifies collateral via VULCAN → Mint 100 HELIOS
Collateral ratio maintained at ≥200%
Real-time audit trail via zk-proofs

### Burning
Burn 100 HELIOS → ATLAS triggers redemption → Receive $100 RWA (at current value)
ATLAS rebalances remaining collateral

### Peg Defense Cascade
±0.3% deviation  → ATLAS alert → ARCHON armed
±0.5% deviation  → L1: Arbitrage bots ($10B flash liquidity) deployed
±1.0% deviation  → L2: Collateral rebalance + L3: Tx throttle + Insurance Fund
±2.0% deviation  → Emergency committee vote via CODEX governance

## 2. Collateral Basket
- Real Estate (tokenized): 40% target (±5% threshold)
- Gold (physical + tokenized): 30% target (±3% threshold)
- T-Bills / Sovereign Credit: 20% target (±2% threshold)
- Liquid (stablecoins, cash): 10% target (±1% threshold)

## 3. Governance
Voting power: 1 CODEX = 1 vote (quadratic voting for large holders)

## 4. Revenue Distribution
- 50%: HELIOS stakers (yield)
- 30%: CODEX burn (deflationary)
- 15%: Treasury
- 5%: Insurance Fund

## 5. Security Layers
1. VULCAN post-quantum cryptography on all key operations
2. BFT consensus across 51 nodes (tolerates up to 17 faulty)
3. zk-SNARK proof-of-reserves published hourly
4. Formal verification of all DAEDALUS-deployed contracts
5. ORACULUM adversarial fuzzing on every upgrade`;

export const FIVE_YEAR_TARGETS = [
  { metric: 'HELIOS Supply', target: '$500B – $1T' },
  { metric: 'CODEX Market Cap', target: '$500B+ at $0.50/token' },
  { metric: 'Collateral Value', target: '$1T – $2T RWA' },
  { metric: 'Total Value Locked (TVL)', target: '$500B+' },
  { metric: 'Daily Volume', target: '$50B+' },
  { metric: 'CODEX Holders', target: '500M+ wallets' },
];

export const RAW_SECURITY_POLICY = `# Security Policy

## Supported Versions
- latest: Supported

## Reporting a Vulnerability
HELIOS CODEX takes security seriously. We operate on a $1T+ collateral protocol — every vulnerability matters.

DO NOT open a public GitHub issue for security vulnerabilities.
Please report to: security@galactic-union.org

We will respond within 24 hours. Critical vulnerabilities may be eligible for our bug bounty program.

## Quantum Security
The VULCAN protocol implements post-quantum cryptography across all sensitive operations. See GALACTIC-UNION/HELIOS-VULCAN for details.`;

export const RAW_CONTRIBUTING = `# Contributing to HELIOS CODEX

Thank you for your interest in contributing to the world's first God-tier sovereign stablecoin protocol.

## Development Process
1. Fork the relevant repository
2. Create a feature branch (git checkout -b feat/your-feature)
3. Commit changes (git commit -m 'feat: add feature')
4. Push to branch (git push origin feat/your-feature)
5. Open a Pull Request

## Commit Convention (Conventional Commits)
- feat: new feature
- fix: bug fix
- docs: documentation
- security: security patch
- perf: performance improvement
- refactor: code refactoring
- test: adding tests
- chore: maintenance

## Code Owners
* @KOSASIH`;
