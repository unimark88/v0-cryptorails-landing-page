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

const solutions = [
  {
    id: "payment-processors",
    title: "Payment Processors",
    subtitle: "Scalable Crypto Payment Gateway Infrastructure",
    description: "Build and operate a professional crypto payment gateway with CryptoRails. Our infrastructure handles the complexity of multi-chain payments, wallet management, and fund consolidation so you can focus on growing your business.",
    features: [
      "White-label payment gateway solutions",
      "Multi-merchant wallet management",
      "Real-time settlement and reconciliation",
      "Customizable fee structures",
      "Advanced reporting and analytics",
      "24/7 transaction monitoring"
    ],
    benefits: [
      { metric: "99.99%", label: "Uptime SLA" },
      { metric: "50+", label: "Supported Networks" },
      { metric: "<1s", label: "Transaction Detection" },
    ],
  },
  {
    id: "otc-desks",
    title: "OTC Desks",
    subtitle: "Institutional-Grade Deposit Management",
    description: "Manage high-value client deposits with confidence. CryptoRails provides the wallet infrastructure OTC desks need for client onboarding, deposit tracking, and efficient treasury operations.",
    features: [
      "Client-segregated deposit wallets",
      "Large transaction monitoring",
      "Compliance-ready audit trails",
      "Multi-signature treasury wallets",
      "Customizable approval workflows",
      "Real-time balance visibility"
    ],
    benefits: [
      { metric: "$2.8B+", label: "Volume Processed" },
      { metric: "Bank-grade", label: "Security" },
      { metric: "100%", label: "Audit Coverage" },
    ],
  },
  {
    id: "trading-platforms",
    title: "Trading Platforms & Exchanges",
    subtitle: "Wallet-Per-User Deposit Infrastructure",
    description: "Offer your users a seamless deposit experience with dedicated wallet addresses. CryptoRails handles the infrastructure complexity while you focus on building great trading features.",
    features: [
      "Instant wallet generation per user",
      "Multi-chain deposit support",
      "Automatic hot/cold wallet management",
      "High-throughput transaction processing",
      "Real-time deposit notifications",
      "Integrated withdrawal management"
    ],
    benefits: [
      { metric: "1M+", label: "Transactions/Month" },
      { metric: "Instant", label: "Wallet Generation" },
      { metric: "Multi-chain", label: "Support" },
    ],
  },
  {
    id: "marketplaces",
    title: "Marketplaces & E-commerce",
    subtitle: "Seamless Crypto Checkout Experience",
    description: "Accept cryptocurrency payments on your marketplace with automatic reconciliation and seller payouts. CryptoRails simplifies crypto payments for multi-vendor platforms.",
    features: [
      "Per-transaction payment wallets",
      "Automatic payment splitting",
      "Seller payout automation",
      "Shopping cart integration",
      "Multi-currency support",
      "Refund management"
    ],
    benefits: [
      { metric: "Simple", label: "Integration" },
      { metric: "Auto", label: "Reconciliation" },
      { metric: "Global", label: "Coverage" },
    ],
  },
  {
    id: "gaming",
    title: "Gaming & Entertainment",
    subtitle: "High-Volume Microtransaction Support",
    description: "Handle millions of in-game transactions with low-latency payment processing. CryptoRails is built to support the unique demands of gaming platforms.",
    features: [
      "High-throughput processing",
      "Low-latency transaction detection",
      "In-game currency integration",
      "Player wallet management",
      "Tournament prize distribution",
      "Cross-platform support"
    ],
    benefits: [
      { metric: "High", label: "Throughput" },
      { metric: "Low", label: "Latency" },
      { metric: "Scalable", label: "Infrastructure" },
    ],
  },
  {
    id: "fintech",
    title: "Fintech & Global Businesses",
    subtitle: "Modern Crypto Payment Rails",
    description: "Integrate cryptocurrency payments into your fintech products. CryptoRails provides the infrastructure for stablecoin settlement, cross-border payments, and treasury management.",
    features: [
      "Stablecoin settlement rails",
      "Cross-border payment support",
      "Multi-currency treasury",
      "Regulatory compliance tools",
      "Banking integration APIs",
      "Enterprise SLA support"
    ],
    benefits: [
      { metric: "Enterprise", label: "Grade" },
      { metric: "Compliant", label: "Infrastructure" },
      { metric: "Global", label: "Reach" },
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
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Crypto Payment Solutions
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">For Every Industry</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            From payment processors to gaming platforms, CryptoRails provides tailored cryptocurrency payment infrastructure for businesses of all types and sizes.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="space-y-20">
          {solutions.map((solution, index) => (
            <div key={solution.id} id={solution.id} className="scroll-mt-24">
              <div className={cn("grid gap-8 lg:grid-cols-2 lg:gap-16", index % 2 === 1 && "lg:flex-row-reverse")}>
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <span className="text-sm font-medium text-cyan-400">{solution.subtitle}</span>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight">{solution.title}</h2>
                  <p className="mt-4 text-lg leading-7 text-slate-400">{solution.description}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                        <svg className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href="/#contact" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition">
                      Learn more about {solution.title}
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
                <div className={cn("rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50 p-8", index % 2 === 1 && "lg:order-1")}>
                  <div className="flex h-full flex-col justify-center">
                    <h3 className="text-lg font-semibold text-slate-300">Key Metrics</h3>
                    <div className="mt-6 grid grid-cols-3 gap-4">
                      {solution.benefits.map((benefit) => (
                        <div key={benefit.label} className="text-center">
                          <div className="text-2xl font-bold text-cyan-400">{benefit.metric}</div>
                          <div className="mt-1 text-xs text-slate-500">{benefit.label}</div>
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
        <div className="rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Find Your Solution</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Contact our team to discuss how CryptoRails can be tailored to your specific industry needs.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              Contact Sales
            </Link>
            <Link href="/product" className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
              View All Features
            </Link>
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
