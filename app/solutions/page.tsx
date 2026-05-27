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
    tagline: "For businesses that want to offer crypto payments to their merchants",
    description: "You want to add crypto to your payment stack but don't want to build blockchain infrastructure from scratch. We get it. CryptoRails gives you enterprise-grade crypto payment rails so you can focus on growing your merchant base.",
    painPoints: [
      "Building blockchain infrastructure is expensive and slow",
      "Managing wallets for thousands of merchants is a nightmare",
      "Reconciliation across multiple chains takes forever"
    ],
    benefits: [
      {
        title: "Launch in weeks, not months",
        description: "Skip years of blockchain development. Our API handles the complexity."
      },
      {
        title: "Scale to millions of merchants",
        description: "Generate unlimited wallets. We handle the infrastructure."
      },
      {
        title: "Automatic reconciliation",
        description: "Every transaction attributed to the right merchant, automatically."
      }
    ],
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
    tagline: "For desks handling high-value client transactions",
    description: "Your clients trust you with large transactions. They expect professional-grade infrastructure. CryptoRails provides the wallet management and audit trails that institutional clients demand.",
    painPoints: [
      "Tracking client deposits manually is risky and time-consuming",
      "Audit requirements are getting stricter every year",
      "Large transaction monitoring needs enterprise security"
    ],
    benefits: [
      {
        title: "Dedicated wallets per client",
        description: "Every client gets their own deposit infrastructure. Complete segregation."
      },
      {
        title: "Compliance-ready audit trails",
        description: "Every transaction logged, timestamped, and exportable for regulators."
      },
      {
        title: "Multi-sig treasury security",
        description: "Large balances protected with institutional-grade security."
      }
    ],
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
    tagline: "For platforms that need wallet-per-user deposit infrastructure",
    description: "Your users expect instant deposits and a smooth experience. CryptoRails handles wallet generation and deposit tracking so you can focus on building great trading features.",
    painPoints: [
      "Managing wallets for thousands of users is complex",
      "Hot/cold wallet management requires security expertise",
      "Deposit delays frustrate users and hurt retention"
    ],
    benefits: [
      {
        title: "Instant wallet generation",
        description: "New user signs up, they get a deposit address immediately."
      },
      {
        title: "Real-time deposit notifications",
        description: "Users see their funds the moment they arrive on-chain."
      },
      {
        title: "Automatic hot/cold management",
        description: "Security without the operational headache."
      }
    ],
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
    tagline: "For platforms that want to accept crypto from global customers",
    description: "Your customers want to pay with crypto. Your sellers want their money. CryptoRails makes crypto checkout as simple as traditional payments, with automatic reconciliation and seller payouts.",
    painPoints: [
      "Crypto checkout is confusing for mainstream customers",
      "Splitting payments between marketplace and sellers is complex",
      "International customers can't always use traditional payments"
    ],
    benefits: [
      {
        title: "Simple checkout experience",
        description: "Customers scan, pay, done. No crypto expertise required."
      },
      {
        title: "Automatic payment splitting",
        description: "Marketplace fee and seller payment, automatically separated."
      },
      {
        title: "Global reach, no borders",
        description: "Accept payments from anywhere, no bank required."
      }
    ],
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
    tagline: "For platforms handling millions of in-game transactions",
    description: "Games move fast. Your payment infrastructure needs to keep up. CryptoRails handles high-volume microtransactions with the speed and reliability gamers expect.",
    painPoints: [
      "Traditional payments have high fees for small transactions",
      "Global players can't always use local payment methods",
      "Tournament prizes need fast, reliable distribution"
    ],
    benefits: [
      {
        title: "Low-latency transactions",
        description: "Payments detected in milliseconds, not minutes."
      },
      {
        title: "Microtransaction friendly",
        description: "Small purchases without the fee overhead of traditional rails."
      },
      {
        title: "Tournament-ready payouts",
        description: "Distribute prizes to thousands of players, automatically."
      }
    ],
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
    description: "You're building something new. You need infrastructure that can keep up with your vision. CryptoRails provides the crypto payment rails for stablecoin settlement, cross-border payments, and next-gen treasury management.",
    painPoints: [
      "Cross-border payments are slow and expensive",
      "Traditional banking rails don't work everywhere",
      "Building compliant crypto infrastructure is hard"
    ],
    benefits: [
      {
        title: "Stablecoin settlement",
        description: "Move money globally with the stability of fiat and speed of crypto."
      },
      {
        title: "Reach the unbanked",
        description: "Your customers only need a crypto wallet, not a bank account."
      },
      {
        title: "Compliance-ready",
        description: "Audit trails and reporting tools for regulatory requirements."
      }
    ],
    metrics: [
      { value: "Enterprise", label: "Grade" },
      { value: "Compliant", label: "Infrastructure" },
      { value: "Global", label: "Reach" },
    ],
  },
];

export default function SolutionsPage() {
  const isDark = true;

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      {/* Header */}
      <header className={cn("sticky top-0 z-50 border-b backdrop-blur-md", isDark ? "border-slate-800/50 bg-[#050816]/80" : "border-slate-200/50 bg-white/80")}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-1.5">
            <img src="/logo.png" alt="CryptoRails Logo" width={36} height={36} style={{ width: '36px', height: '36px', minWidth: '36px', minHeight: '36px' }} className="object-contain" />
            <span className="text-lg font-semibold tracking-tight text-slate-50">CryptoRails</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/product" className="text-sm font-medium text-slate-300 hover:text-white transition">Product</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition">How it works</Link>
            <Link href="/solutions" className="text-sm font-medium text-blue-400">Solutions</Link>
            <Link href="/developers" className="text-sm font-medium text-slate-300 hover:text-white transition">Developers</Link>
            <Link href="/faq" className="text-sm font-medium text-slate-300 hover:text-white transition">FAQ</Link>
          </nav>
          <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
            Contact Sales
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-500/10 to-transparent blur-3xl" />
          <div className="absolute -bottom-40 right-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent blur-3xl" />
        </div>
        <div className="relative text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2">
            <span className="text-sm font-medium text-cyan-300">Industry-specific solutions</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Crypto Payments Built for
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Your Industry</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Every business is different. That is why CryptoRails is designed to adapt to your specific needs, whether you are running an exchange, marketplace, or fintech startup.
          </p>
        </div>

        {/* Quick navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {solutions.map((solution) => (
            <a
              key={solution.id}
              href={`#${solution.id}`}
              className="rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800"
            >
              {solution.title}
            </a>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="space-y-32">
          {solutions.map((solution, index) => (
            <div key={solution.id} id={solution.id} className="scroll-mt-24">
              <div className={cn("grid gap-12 lg:grid-cols-2 lg:gap-20 items-start", index % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                {/* Content */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
                    {solution.tagline}
                  </div>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight">{solution.title}</h2>
                  <p className="mt-1 text-lg text-cyan-400">{solution.subtitle}</p>
                  <p className="mt-4 text-lg leading-7 text-slate-400">{solution.description}</p>
                  
                  {/* Pain points */}
                  <div className="mt-8">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Common challenges</h3>
                    <ul className="mt-4 space-y-3">
                      {solution.painPoints.map((pain) => (
                        <li key={pain} className="flex items-start gap-3 text-sm text-slate-400">
                          <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {pain}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="mt-8 space-y-4">
                    {solution.benefits.map((benefit) => (
                      <div key={benefit.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                        <div className="flex items-start gap-3">
                          <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <h4 className="font-semibold text-slate-200">{benefit.title}</h4>
                            <p className="mt-1 text-sm text-slate-500">{benefit.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link 
                      href="/#contact" 
                      className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition"
                    >
                      Talk to us about {solution.title}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div className="sticky top-24 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50 p-8">
                    <div className="flex justify-center">
                      <solution.icon className="h-40 w-40" />
                    </div>
                    <div className="mt-8 grid grid-cols-3 gap-4">
                      {solution.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">{metric.value}</div>
                          <div className="mt-1 text-xs text-slate-500">{metric.label}</div>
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
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <div className="relative">
            <h2 className="text-3xl font-bold">Not Sure Which Solution Fits?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Our team has helped hundreds of businesses find the right crypto payment setup. Let us help you too.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
                Schedule a Consultation
              </Link>
              <Link href="/product" className="rounded-lg border border-slate-600 bg-slate-800/50 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
                Explore All Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link href="/" className="flex items-center gap-1.5">
              <img src="/logo.png" alt="CryptoRails Logo" width={36} height={36} className="h-9 w-9 object-contain" />
              <span className="text-lg font-semibold text-slate-50">CryptoRails</span>
            </Link>
            <p className="text-sm text-slate-500">© 2024 CryptoRails. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
