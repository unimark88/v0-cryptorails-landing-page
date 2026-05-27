import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Crypto Payment Gateway Product | Segregated Wallets & Treasury Management | CryptoRails",
  description: "Discover CryptoRails crypto payment gateway features: segregated wallet architecture, automated fund consolidation, real-time blockchain monitoring, and secure treasury management for enterprise businesses.",
  keywords: [
    "crypto payment gateway features",
    "segregated wallet architecture",
    "crypto treasury management",
    "USDT payment processing",
    "blockchain wallet infrastructure",
    "multi-chain payment gateway",
    "crypto fund consolidation",
    "enterprise crypto payments",
    "stablecoin payment gateway",
    "real-time payment monitoring"
  ],
  alternates: {
    canonical: "/product",
  },
  openGraph: {
    title: "CryptoRails Product - Enterprise Crypto Payment Gateway Features",
    description: "Explore segregated wallets, automated fund consolidation, and treasury management features for scalable crypto payment processing.",
    url: "https://cryptorails.tech/product",
    type: "website",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const features = [
  {
    title: "Segregated Wallet Architecture",
    description: "Generate unique deposit wallet addresses for each user, merchant, invoice, or transaction. This architecture provides clear fund attribution, simplified reconciliation, and enhanced security by isolating each transaction flow.",
    benefits: ["Clear fund attribution", "Simplified reconciliation", "Enhanced security", "Audit-friendly structure"],
  },
  {
    title: "Automated Fund Consolidation",
    description: "Automatically sweep funds from multiple segregated wallets into a central treasury wallet based on configurable rules. Reduce operational overhead and maintain clean treasury management.",
    benefits: ["Configurable sweep rules", "Reduced operational overhead", "Clean treasury management", "Gas-optimized transfers"],
  },
  {
    title: "Real-time Blockchain Monitoring",
    description: "Track incoming payments and blockchain confirmations in real-time. Our monitoring infrastructure provides instant notifications and full visibility into all wallet activity across supported networks.",
    benefits: ["Instant notifications", "Multi-chain visibility", "Confirmation tracking", "Activity dashboards"],
  },
  {
    title: "Multi-Chain Support",
    description: "Accept payments across 50+ blockchain networks including Ethereum, Tron, BSC, Polygon, and more. Support for USDT, USDC, BTC, ETH, and other major cryptocurrencies.",
    benefits: ["50+ supported chains", "Major stablecoin support", "Cross-chain flexibility", "Network redundancy"],
  },
  {
    title: "Enterprise-Grade Security",
    description: "Bank-grade security infrastructure with multi-signature wallets, hardware security modules (HSM), encrypted key management, and comprehensive audit logging.",
    benefits: ["Multi-signature support", "HSM integration", "Encrypted key storage", "Audit logging"],
  },
  {
    title: "Developer-Friendly APIs",
    description: "RESTful APIs with comprehensive documentation, webhooks for real-time event notifications, and SDK libraries for popular programming languages. Integrate in hours, not weeks.",
    benefits: ["RESTful API design", "Webhook notifications", "SDK libraries", "Quick integration"],
  },
];

const useCases = [
  {
    title: "Payment Processors",
    description: "Build scalable crypto payment gateways with structured wallet flows and cleaner reconciliation.",
  },
  {
    title: "Crypto Exchanges",
    description: "Manage user deposits with wallet-per-user architecture and automated fund consolidation.",
  },
  {
    title: "E-commerce Platforms",
    description: "Accept cryptocurrency payments with automatic conversion and settlement workflows.",
  },
  {
    title: "Gaming & Entertainment",
    description: "Handle high-volume microtransactions with efficient wallet management and real-time tracking.",
  },
];

export default function ProductPage() {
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
            <Link href="/product" className="text-sm font-medium text-blue-400">Product</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition">How it works</Link>
            <Link href="/solutions" className="text-sm font-medium text-slate-300 hover:text-white transition">Solutions</Link>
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
            Enterprise Crypto Payment
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Gateway Infrastructure</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            CryptoRails provides the complete infrastructure for businesses to accept, manage, and consolidate cryptocurrency payments at scale. Built for enterprises that need reliability, security, and operational clarity.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight">Core Features</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          Everything you need to build and scale a professional crypto payment operation
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-xl font-semibold text-slate-100">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
              <ul className="mt-4 space-y-2">
                {feature.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight">Built for Every Industry</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="rounded-lg border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50 p-5">
              <h3 className="font-semibold text-slate-100">{useCase.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{useCase.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Join leading businesses using CryptoRails for their crypto payment infrastructure.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              Contact Sales
            </Link>
            <Link href="/developers" className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
              View Documentation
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
