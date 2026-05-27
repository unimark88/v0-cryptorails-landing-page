import type { Metadata } from "next";
import { SolutionsContent } from "./solutions-content";

export const metadata: Metadata = {
  title: "Crypto Payment Solutions by Industry | Payment Gateway Use Cases | CryptoRails",
  description: "Discover CryptoRails crypto payment solutions for payment processors, OTC desks, trading platforms, marketplaces, gaming, and fintech. Industry-specific cryptocurrency payment infrastructure.",
  keywords: [
    "crypto payment solutions",
    "payment processor crypto gateway",
    "OTC desk crypto infrastructure",
    "trading platform crypto payments",
    "marketplace crypto payments",
    "gaming crypto payments",
    "fintech crypto integration",
    "enterprise crypto solutions",
    "crypto payment use cases",
    "industry crypto payments"
  ],
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Crypto Payment Solutions for Every Industry - CryptoRails",
    description: "Industry-specific cryptocurrency payment solutions for payment processors, exchanges, marketplaces, gaming platforms, and fintech companies.",
    url: "https://cryptorails.tech/solutions",
    type: "website",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// Solution Icons
function PaymentProcessorIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="4" y="14" width="56" height="36" rx="4" stroke="url(#solGrad1)" strokeWidth="2" />
      <path d="M4 26h56" stroke="url(#solGrad1)" strokeWidth="2" />
      <rect x="10" y="32" width="14" height="10" rx="2" fill="url(#solGrad1)" fillOpacity="0.3" />
      <path d="M32 35h20M32 41h14" stroke="url(#solGrad1)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function OTCIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="10" stroke="url(#solGrad2)" strokeWidth="2" />
      <path d="M20 16v8l4 2" stroke="url(#solGrad2)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="20" r="10" stroke="url(#solGrad2)" strokeWidth="2" />
      <path d="M44 16v8l4 2" stroke="url(#solGrad2)" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 44h32" stroke="url(#solGrad2)" strokeWidth="2" />
      <path d="M20 38v12M44 38v12" stroke="url(#solGrad2)" strokeWidth="2" strokeLinecap="round" />
      <path d="M28 44l4-4 4 4" stroke="url(#solGrad2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExchangeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M8 8v48h48" stroke="url(#solGrad3)" strokeWidth="2" strokeLinecap="round" />
      <rect x="16" y="28" width="8" height="20" rx="1" fill="url(#solGrad3)" fillOpacity="0.5" />
      <rect x="28" y="18" width="8" height="30" rx="1" fill="url(#solGrad3)" fillOpacity="0.3" />
      <rect x="40" y="24" width="8" height="24" rx="1" fill="url(#solGrad3)" fillOpacity="0.5" />
      <path d="M12 36l12-10 12 6 12-14" stroke="url(#solGrad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="18" r="4" fill="url(#solGrad3)" />
    </svg>
  );
}

function MarketplaceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="52" r="5" fill="url(#solGrad4)" />
      <circle cx="48" cy="52" r="5" fill="url(#solGrad4)" />
      <path d="M4 8h8l6 32h36l6-24H18" stroke="url(#solGrad4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28" y="20" width="16" height="12" rx="2" fill="url(#solGrad4)" fillOpacity="0.3" stroke="url(#solGrad4)" strokeWidth="1.5" />
    </svg>
  );
}

function GamingIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="4" y="16" width="56" height="32" rx="8" stroke="url(#solGrad5)" strokeWidth="2" />
      <path d="M16 32h10M21 27v10" stroke="url(#solGrad5)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="42" cy="28" r="4" fill="url(#solGrad5)" />
      <circle cx="50" cy="32" r="4" fill="url(#solGrad5)" fillOpacity="0.5" />
      <circle cx="42" cy="38" r="4" fill="url(#solGrad5)" fillOpacity="0.5" />
      <circle cx="34" cy="32" r="4" fill="url(#solGrad5)" fillOpacity="0.5" />
    </svg>
  );
}

function FintechIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="26" stroke="url(#solGrad6)" strokeWidth="2" />
      <path d="M6 32h52" stroke="url(#solGrad6)" strokeWidth="1.5" />
      <path d="M32 6c6 8 10 16 10 26s-4 18-10 26c-6-8-10-16-10-26s4-18 10-26" stroke="url(#solGrad6)" strokeWidth="1.5" />
      <path d="M10 18h44M10 46h44" stroke="url(#solGrad6)" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="8" fill="url(#solGrad6)" fillOpacity="0.3" stroke="url(#solGrad6)" strokeWidth="1.5" />
    </svg>
  );
}

const solutions = [
  {
    id: "payment-processors",
    icon: PaymentProcessorIcon,
    title: "Payment Processors",
    subtitle: "Build Your Crypto Payment Empire",
    tagline: "For businesses offering crypto payments to merchants",
    content: `CryptoRails gives you enterprise-grade crypto payment rails so you can focus on growing your merchant base instead of building blockchain infrastructure from scratch.

With our platform, you can **launch in weeks, not months** and **scale to millions of merchants** effortlessly. Each merchant gets dedicated deposit addresses across multiple blockchains, all managed through a single API. **Automatic reconciliation** means every transaction is attributed to the right merchant with complete audit trails. Plus, **multi-chain support** for Bitcoin, Ethereum, USDT, USDC, and 50+ assets out of the box.`,
    metrics: [
      { value: "99.99%", label: "Uptime SLA" },
      { value: "50+", label: "Networks" },
      { value: "<1s", label: "Detection" },
    ],
  },
  {
    id: "otc-desks",
    icon: OTCIcon,
    title: "OTC Desks",
    subtitle: "Institutional-Grade Client Management",
    tagline: "For desks handling high-value transactions",
    content: `Your institutional clients expect professional-grade infrastructure with complete transparency. CryptoRails provides the wallet management and audit trails that sophisticated investors and regulators demand.

Get **dedicated wallets per client** with complete fund segregation, **compliance-ready audit trails** with timestamps and blockchain confirmations, and **multi-sig treasury security** with configurable approval workflows. Your clients see their transactions the moment they hit the blockchain through **real-time dashboards**.`,
    metrics: [
      { value: "$2.8B+", label: "Processed" },
      { value: "100%", label: "Audit Coverage" },
      { value: "Bank-grade", label: "Security" },
    ],
  },
  {
    id: "trading-platforms",
    icon: ExchangeIcon,
    title: "Trading Platforms & Exchanges",
    subtitle: "Seamless User Deposit Experience",
    tagline: "For platforms needing wallet-per-user infrastructure",
    content: `Your users expect instant deposits and a smooth experience. CryptoRails handles wallet generation and deposit tracking so you can focus on building great trading features.

**Instant wallet generation** means new users get deposit addresses immediately. **Real-time deposit notifications** let users see funds the moment they arrive on-chain. **Automatic hot/cold management** keeps funds secure while ensuring withdrawal liquidity. Support **multi-chain deposits** for USDT on Ethereum, Tron, or Solana through one integration.`,
    metrics: [
      { value: "1M+", label: "Txns/Month" },
      { value: "Instant", label: "Wallet Gen" },
      { value: "Multi-chain", label: "Support" },
    ],
  },
  {
    id: "marketplaces",
    icon: MarketplaceIcon,
    title: "Marketplaces & E-commerce",
    subtitle: "Crypto Checkout That Just Works",
    tagline: "For platforms accepting crypto globally",
    content: `Your customers want to pay with crypto and your sellers want their money quickly. CryptoRails makes crypto checkout as simple as traditional payments.

Offer a **simple checkout experience** where customers scan, pay, and done. **Automatic payment splitting** separates marketplace fees from seller revenue instantly. Accept payments from anywhere with **global reach** - no bank account required. Every payment has **order-level tracking** for easy refunds and dispute resolution.`,
    metrics: [
      { value: "Simple", label: "Integration" },
      { value: "Auto", label: "Reconciliation" },
      { value: "Global", label: "Coverage" },
    ],
  },
  {
    id: "gaming",
    icon: GamingIcon,
    title: "Gaming & Entertainment",
    subtitle: "Built for Speed and Scale",
    tagline: "For high-volume gaming transactions",
    content: `Games move fast and your payment infrastructure needs to keep up. CryptoRails handles high-volume microtransactions with the speed gamers expect.

**Low-latency transactions** are detected in milliseconds. **Microtransaction friendly** pricing makes even small purchases viable. **Tournament-ready payouts** distribute prizes to thousands of players in a single batch. Players worldwide can participate with **global accessibility** - no bank account needed.`,
    metrics: [
      { value: "High", label: "Throughput" },
      { value: "Low", label: "Latency" },
      { value: "Scalable", label: "Infra" },
    ],
  },
  {
    id: "fintech",
    icon: FintechIcon,
    title: "Fintech & Global Businesses",
    subtitle: "Modern Crypto Payment Rails",
    tagline: "For companies building the future of finance",
    content: `You are building something new and need infrastructure that keeps up. CryptoRails provides crypto payment rails for stablecoin settlement, cross-border payments, and treasury management.

Enable **stablecoin settlement** that completes in minutes instead of days. **Reach the unbanked** - customers only need a crypto wallet. Our **compliance-ready infrastructure** includes complete audit trails and reporting tools. Streamline operations with **treasury automation** and configurable approval workflows.`,
    metrics: [
      { value: "Enterprise", label: "Grade" },
      { value: "Compliant", label: "Infrastructure" },
      { value: "Global", label: "Reach" },
    ],
  },
];

// Helper function to render content with bold markdown
function renderContent(content: string) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="text-slate-200">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function SolutionsPage() {
  return <SolutionsContent />;
}
