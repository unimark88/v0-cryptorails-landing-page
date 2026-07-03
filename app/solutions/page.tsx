import type { Metadata } from "next";
import Link from "next/link";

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
    siteName: "CryptoRails",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CryptoRails Industry Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crypto Payment Solutions for Every Industry - CryptoRails",
    description: "Industry-specific cryptocurrency payment solutions for enterprises across every sector.",
    images: ["/og-image.png"],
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
    title: "Cross-Border B2B Invoicing & SWIFT Alternatives",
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
    title: "Automated Mass Payouts & Global Marketplace Payroll",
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
    title: "Programmatic Infrastructure for Web3 Protocols & AI Agents",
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
  const isDark = true;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://cryptorails.tech" },
      { "@type": "ListItem", position: 2, name: "Solutions", item: "https://cryptorails.tech/solutions" },
    ],
  };

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Header */}
      <header className={cn("sticky top-0 z-50 border-b backdrop-blur-md", isDark ? "border-slate-800/50 bg-[#050816]/80" : "border-slate-200/50 bg-white/80")}>
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-1.5">
            <img src="/logo.png" alt="CryptoRails Logo" width={32} height={32} className="h-8 w-8 object-contain sm:h-9 sm:w-9" />
            <span className="text-base font-semibold tracking-tight text-slate-50 sm:text-lg">CryptoRails</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            <Link href="/product" className="text-sm font-medium text-slate-300 hover:text-white transition">Product</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition">How it works</Link>
            <Link href="/solutions" className="text-sm font-medium text-blue-400">Solutions</Link>
            <Link href="/developers" className="text-sm font-medium text-slate-300 hover:text-white transition">Developers</Link>
            <Link href="/faq" className="text-sm font-medium text-slate-300 hover:text-white transition">FAQ</Link>
          </nav>
          <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90 sm:px-4 sm:py-2 sm:text-sm">
            Contact Sales
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-blue-500/10 to-transparent blur-3xl sm:h-[500px] sm:w-[500px]" />
          <div className="absolute -bottom-40 right-1/4 h-[250px] w-[250px] rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent blur-3xl sm:h-[400px] sm:w-[400px]" />
        </div>
        <div className="relative text-center">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Enterprise Solutions Powered by
            <span className="mt-1 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent sm:mt-2">Crypto Rails</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:mt-6 sm:text-base sm:leading-7">
            Every business is different. That is why CryptoRails is designed to adapt to your specific needs, whether you are running an exchange, marketplace, or fintech startup.
          </p>
        </div>

        {/* Quick navigation - horizontal scroll on mobile */}
        <div className="mt-8 -mx-4 px-4 overflow-x-auto sm:mx-0 sm:px-0 sm:mt-10 sm:overflow-visible">
          <div className="flex gap-2 pb-2 sm:flex-wrap sm:justify-center sm:gap-3 sm:pb-0">
            {solutions.map((solution) => (
              <a
                key={solution.id}
                href={`#${solution.id}`}
                className="flex-shrink-0 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 sm:px-4 sm:py-2 sm:text-sm"
              >
                {solution.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {solutions.map((solution, index) => (
            <div key={solution.id} id={solution.id} className="scroll-mt-20">
              <div className={cn("grid gap-6 lg:grid-cols-2 lg:gap-16 items-start", index % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                {/* Content */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                    {solution.tagline}
                  </div>
                  <h2 className="mt-3 text-xl font-bold tracking-tight sm:mt-4 sm:text-2xl">{solution.title}</h2>
                  <p className="mt-1 text-sm text-cyan-400 sm:text-base">{solution.subtitle}</p>
                  
                  {/* Content paragraphs with bold keywords */}
                  <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-3">
                    {solution.content.split('\n\n').map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-sm leading-relaxed text-slate-400 sm:text-[15px] sm:leading-7">
                        {renderContent(paragraph)}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Visual - smaller on mobile */}
                <div className="relative order-first lg:order-none">
                  <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50 p-4 sm:rounded-2xl sm:p-6 lg:sticky lg:top-24 lg:p-8">
                    <div className="flex justify-center">
                      <solution.icon className="h-20 w-20 sm:h-28 sm:w-28 lg:h-40 lg:w-40" />
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-4 lg:mt-8">
                      {solution.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-base font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent sm:text-xl lg:text-2xl">{metric.value}</div>
                          <div className="mt-0.5 text-[10px] text-slate-500 sm:mt-1 sm:text-xs">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-6 text-center sm:rounded-3xl sm:p-10 lg:p-12">
          <div className="relative">
            <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl">Not Sure Which Solution Fits?</h2>
            <p className="mx-auto mt-3 max-w-xl text-xs text-slate-400 sm:mt-4 sm:text-sm">
              Our team has helped hundreds of businesses find the right crypto payment setup. Let us help you too.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90">
                Schedule a Consultation
              </Link>
              <Link href="/product" className="rounded-lg border border-slate-600 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800">
                Explore All Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
            <Link href="/" className="flex items-center gap-1.5">
              <img src="/logo.png" alt="CryptoRails Logo" width={32} height={32} className="h-8 w-8 object-contain sm:h-9 sm:w-9" />
              <span className="text-base font-semibold text-slate-50 sm:text-lg">CryptoRails</span>
            </Link>
            <p className="text-xs text-slate-500 sm:text-sm">© 2024 CryptoRails. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
