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
    description: "You want to add crypto to your payment stack but building blockchain infrastructure from scratch takes years and millions in development costs. CryptoRails gives you enterprise-grade crypto payment rails so you can focus on growing your merchant base instead of managing node infrastructure.",
    longDescription: "As a payment processor, your merchants trust you to handle their money reliably and efficiently. When you add cryptocurrency acceptance to your platform, you need the same level of reliability and professionalism that your merchants expect from traditional payment rails. CryptoRails provides the complete infrastructure layer that lets you offer crypto payments without becoming a blockchain company. Our segregated wallet architecture means every merchant gets their own deposit addresses, making reconciliation automatic and dispute resolution straightforward. You can onboard new merchants in seconds with our API, and they start accepting crypto immediately.",
    benefits: [
      {
        title: "Launch in weeks, not months",
        description: "Skip years of blockchain development. Our API handles wallet generation, transaction monitoring, and fund consolidation so your team can focus on merchant acquisition and support."
      },
      {
        title: "Scale to millions of merchants",
        description: "Generate unlimited segregated wallets for your merchants. Each merchant gets dedicated deposit addresses across multiple blockchains, all managed through a single API integration."
      },
      {
        title: "Automatic reconciliation",
        description: "Every transaction is automatically attributed to the right merchant with complete audit trails. No more manual matching or spreadsheet reconciliation at month end."
      },
      {
        title: "Multi-chain support out of the box",
        description: "Support Bitcoin, Ethereum, USDT, USDC, and 50+ other assets without building separate integrations for each blockchain network."
      }
    ],
    metrics: [
      { value: "99.99%", label: "Uptime SLA" },
      { value: "50+", label: "Networks" },
      { value: "<1s", label: "Detection" },
    ],
    useCase: "A payment processor with 10,000 merchants can generate unique deposit addresses for each merchant, automatically track all incoming payments, and consolidate funds into a central treasury with complete attribution and reporting."
  },
  {
    id: "otc-desks",
    icon: OTCIcon,
    title: "OTC Desks",
    subtitle: "Institutional-Grade Client Management",
    tagline: "For desks handling high-value client transactions",
    description: "Your clients trust you with large transactions and they expect professional-grade infrastructure with complete transparency. CryptoRails provides the wallet management and audit trails that institutional clients and regulators demand.",
    longDescription: "Over-the-counter desks handle some of the largest cryptocurrency transactions in the market. Your clients are sophisticated investors, family offices, and institutions that require bank-grade operational security and complete audit trails for every transaction. Manual wallet management and spreadsheet tracking simply do not meet these standards. CryptoRails provides the infrastructure that institutional clients expect, with dedicated wallets per client, real-time transaction monitoring, and comprehensive reporting that satisfies even the most demanding compliance requirements. Every deposit is tracked from the moment it hits the blockchain, with automatic attribution to the correct client account.",
    benefits: [
      {
        title: "Dedicated wallets per client",
        description: "Every client gets their own deposit infrastructure with complete segregation. No commingling of funds, ever. This simplifies accounting, improves security, and builds client confidence."
      },
      {
        title: "Compliance-ready audit trails",
        description: "Every transaction logged with timestamps, blockchain confirmations, and complete metadata. Export reports for regulators, auditors, or client requests in seconds."
      },
      {
        title: "Multi-sig treasury security",
        description: "Large balances protected with institutional-grade security policies. Configure approval workflows, spending limits, and multi-signature requirements for treasury operations."
      },
      {
        title: "Real-time client dashboards",
        description: "Give your clients visibility into their deposit status with white-label dashboard access. They see their transactions the moment they hit the blockchain."
      }
    ],
    metrics: [
      { value: "$2.8B+", label: "Processed" },
      { value: "100%", label: "Audit Coverage" },
      { value: "Bank-grade", label: "Security" },
    ],
    useCase: "An OTC desk handling $50M+ monthly volume can provide each institutional client with dedicated deposit addresses, real-time transaction visibility, and comprehensive monthly statements that meet regulatory and audit requirements."
  },
  {
    id: "trading-platforms",
    icon: ExchangeIcon,
    title: "Trading Platforms & Exchanges",
    subtitle: "Seamless User Deposit Experience",
    tagline: "For platforms that need wallet-per-user deposit infrastructure",
    description: "Your users expect instant deposits and a smooth experience when they want to start trading. CryptoRails handles wallet generation and deposit tracking so you can focus on building great trading features and growing your user base.",
    longDescription: "Cryptocurrency exchanges and trading platforms live or die by user experience. When a new user signs up, they want to start trading immediately. Any friction in the deposit process means lost users and lost revenue. CryptoRails provides instant wallet generation so every new user gets deposit addresses the moment they complete registration. Real-time deposit detection means users see their funds within seconds of blockchain confirmation. Automatic hot and cold wallet management keeps the majority of funds secure while ensuring sufficient liquidity for withdrawals. Your engineering team can focus on building trading features instead of managing blockchain infrastructure.",
    benefits: [
      {
        title: "Instant wallet generation",
        description: "New user signs up, they get deposit addresses immediately across all supported networks. Zero wait time, zero manual intervention, unlimited scale."
      },
      {
        title: "Real-time deposit notifications",
        description: "Users see their funds the moment they arrive on-chain with instant balance updates. Webhook notifications let you trigger in-app alerts, emails, or trading credits automatically."
      },
      {
        title: "Automatic hot and cold management",
        description: "Intelligent fund management keeps operational liquidity in hot wallets while automatically sweeping excess funds to cold storage. Security without the operational headache."
      },
      {
        title: "Multi-chain deposits unified",
        description: "Users can deposit the same asset across different networks like USDT on Ethereum, Tron, or Solana. All managed through one integration with automatic reconciliation."
      }
    ],
    metrics: [
      { value: "1M+", label: "Txns/Month" },
      { value: "Instant", label: "Wallet Gen" },
      { value: "Multi-chain", label: "Support" },
    ],
    useCase: "A trading platform with 100,000 users can automatically generate deposit addresses for each user, detect deposits in real-time, credit accounts instantly, and maintain secure cold storage without any manual operational overhead."
  },
  {
    id: "marketplaces",
    icon: MarketplaceIcon,
    title: "Marketplaces & E-commerce",
    subtitle: "Crypto Checkout That Just Works",
    tagline: "For platforms that want to accept crypto from global customers",
    description: "Your customers want to pay with crypto and your sellers want their money quickly. CryptoRails makes crypto checkout as simple as traditional payments, with automatic reconciliation and seller payouts that just work.",
    longDescription: "E-commerce marketplaces face unique challenges with cryptocurrency payments. You need to accept payments from buyers, take your marketplace fee, and route the remainder to sellers, all while maintaining accurate records for taxes and disputes. Traditional crypto payment solutions were not built for this complexity. CryptoRails provides automatic payment splitting that separates marketplace fees from seller revenue at the transaction level. Each order gets a unique payment address, making refunds and dispute resolution straightforward. Global customers can pay with crypto even if they do not have access to traditional banking, expanding your addressable market significantly.",
    benefits: [
      {
        title: "Simple checkout experience",
        description: "Customers scan a QR code, send payment, and the order is confirmed. No crypto expertise required from your buyers. Works with any wallet app they already use."
      },
      {
        title: "Automatic payment splitting",
        description: "Configure your marketplace fee percentage and seller payments are automatically calculated and tracked. Complete transparency for sellers and simplified accounting for your team."
      },
      {
        title: "Global reach without borders",
        description: "Accept payments from customers anywhere in the world. No bank account required, no currency conversion fees, no failed international transactions."
      },
      {
        title: "Order-level tracking",
        description: "Every payment linked to a specific order with complete audit trail. Makes refund processing, dispute resolution, and customer support straightforward."
      }
    ],
    metrics: [
      { value: "Simple", label: "Integration" },
      { value: "Auto", label: "Reconciliation" },
      { value: "Global", label: "Coverage" },
    ],
    useCase: "A marketplace with 5,000 sellers can offer crypto checkout to global customers, automatically split each payment between marketplace fee and seller revenue, and provide complete transaction records for tax reporting."
  },
  {
    id: "gaming",
    icon: GamingIcon,
    title: "Gaming & Entertainment",
    subtitle: "Built for Speed and Scale",
    tagline: "For platforms handling millions of in-game transactions",
    description: "Games move fast and your payment infrastructure needs to keep up with player expectations. CryptoRails handles high-volume microtransactions with the speed and reliability that gamers demand from modern gaming platforms.",
    longDescription: "Gaming platforms operate at a scale and speed that traditional payment infrastructure struggles to match. Players expect instant transactions when purchasing in-game items, and tournament organizers need to distribute prizes to thousands of winners quickly. Traditional payment rails charge fees that make microtransactions uneconomical, and international players often cannot access local payment methods. Cryptocurrency solves these problems, but only if the infrastructure can handle the volume. CryptoRails provides low-latency transaction detection, support for high-volume microtransactions, and batch payout capabilities that make prize distribution to thousands of players a single API call.",
    benefits: [
      {
        title: "Low-latency transactions",
        description: "Payments detected in milliseconds after blockchain confirmation. Players get instant credit for purchases so gameplay is never interrupted by payment processing delays."
      },
      {
        title: "Microtransaction friendly",
        description: "Small purchases without the fee overhead of traditional payment rails. Stablecoin payments on efficient networks make even $1 transactions economically viable."
      },
      {
        title: "Tournament-ready payouts",
        description: "Distribute prizes to thousands of players in a single batch operation. Automatic wallet generation for winners, configurable payout schedules, and complete audit trails."
      },
      {
        title: "Global player accessibility",
        description: "Players from any country can participate and receive payments. No bank account required, no currency conversion delays, no geographic restrictions."
      }
    ],
    metrics: [
      { value: "High", label: "Throughput" },
      { value: "Low", label: "Latency" },
      { value: "Scalable", label: "Infra" },
    ],
    useCase: "A gaming platform hosting tournaments can accept entry fees from players worldwide, track individual player accounts, and distribute prize pools to thousands of winners automatically with complete tax reporting."
  },
  {
    id: "fintech",
    icon: FintechIcon,
    title: "Fintech & Global Businesses",
    subtitle: "Modern Crypto Payment Rails",
    tagline: "For companies building the future of finance",
    description: "You are building something new and you need infrastructure that can keep up with your vision. CryptoRails provides the crypto payment rails for stablecoin settlement, cross-border payments, and next-generation treasury management.",
    longDescription: "Fintech companies and global businesses are discovering that cryptocurrency rails solve problems that traditional banking cannot. Cross-border payments that take days and cost significant fees can be completed in minutes with stablecoins. Businesses operating in emerging markets can reach customers who have smartphones but not bank accounts. Treasury teams can move funds between entities globally without correspondent banking delays. CryptoRails provides the infrastructure layer that makes these use cases possible with enterprise-grade reliability. Our compliance-ready audit trails and reporting tools ensure you can meet regulatory requirements as the landscape evolves.",
    benefits: [
      {
        title: "Stablecoin settlement",
        description: "Move money globally with the stability of fiat and speed of crypto. USDT and USDC settlements complete in minutes instead of days, with significantly lower fees than wire transfers."
      },
      {
        title: "Reach the unbanked",
        description: "Your customers only need a crypto wallet, not a bank account. Expand your addressable market to billions of people who have smartphones but limited access to traditional banking."
      },
      {
        title: "Compliance-ready infrastructure",
        description: "Complete audit trails, transaction monitoring, and reporting tools built for regulatory requirements. Export data for compliance teams, auditors, and regulators as needed."
      },
      {
        title: "Treasury automation",
        description: "Automated fund consolidation, multi-entity management, and configurable approval workflows. Reduce manual treasury operations while maintaining complete oversight."
      }
    ],
    metrics: [
      { value: "Enterprise", label: "Grade" },
      { value: "Compliant", label: "Infrastructure" },
      { value: "Global", label: "Reach" },
    ],
    useCase: "A fintech company serving emerging markets can accept customer payments via crypto, settle with partners using stablecoins, and manage multi-country treasury operations through a single integrated platform."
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
                  <p className="mt-4 leading-7 text-slate-500">{solution.longDescription}</p>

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

                  {/* Use Case */}
                  <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Example Use Case
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{solution.useCase}</p>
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
