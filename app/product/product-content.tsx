"use client";

import Link from "next/link";
import { SiteHeader, SiteFooter, PageWrapper, useDarkMode } from "@/components/site-layout";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// Icon components
function WalletIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <rect x="5" y="13" width="4" height="3" rx="0.5" fill="url(#iconGradient)" fillOpacity="0.3" />
    </svg>
  );
}

function ConsolidateIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient2)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="6" r="3" />
      <rect x="14" y="14" width="8" height="8" rx="2" fill="url(#iconGradient2)" fillOpacity="0.2" />
      <path d="M9 6h6M9 18h3M6 9v6M18 9v3" strokeLinecap="round" />
      <path d="M18 14v4M16 16h4" strokeLinecap="round" />
    </svg>
  );
}

function MonitorIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient3)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" strokeLinecap="round" />
      <path d="M6 8l3 3 3-3 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="8" r="1.5" fill="url(#iconGradient3)" />
    </svg>
  );
}

function ChainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient4)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9" />
      <path d="M2 12h20" />
      <path d="M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient5)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M12 2l8 4v6c0 5.5-3.5 10-8 11-4.5-1-8-5.5-8-11V6l8-4z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ApiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="url(#iconGradient6)" strokeWidth="1.5">
      <defs>
        <linearGradient id="iconGradient6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M8 3v3a2 2 0 0 1-2 2H3" strokeLinecap="round" />
      <path d="M16 3v3a2 2 0 0 0 2 2h3" strokeLinecap="round" />
      <path d="M8 21v-3a2 2 0 0 0-2-2H3" strokeLinecap="round" />
      <path d="M16 21v-3a2 2 0 0 1 2-2h3" strokeLinecap="round" />
      <rect x="7" y="7" width="10" height="10" rx="1" fill="url(#iconGradient6)" fillOpacity="0.1" />
      <path d="M10 12h4M12 10v4" strokeLinecap="round" />
    </svg>
  );
}

const features = [
  {
    icon: WalletIcon,
    title: "Segregated Wallet Architecture",
    subtitle: "Keep every transaction separate and traceable",
    description: "Generate unique deposit wallet addresses for each user, merchant, or transaction. No more confusion about where funds came from.",
    benefits: [
      "Know exactly who paid what, instantly",
      "Reconcile accounts in minutes, not hours",
      "Eliminate manual tracking errors",
      "Pass audits with confidence"
    ],
  },
  {
    icon: ConsolidateIcon,
    title: "Automated Fund Consolidation",
    subtitle: "Your funds, where you need them",
    description: "Automatically sweep funds from multiple wallets into your central treasury. Set your rules, and let the system handle the rest.",
    benefits: [
      "Wake up to consolidated funds",
      "Cut operational costs by 80%",
      "Never miss a consolidation window",
      "Optimize gas fees automatically"
    ],
  },
  {
    icon: MonitorIcon,
    title: "Real-time Blockchain Monitoring",
    subtitle: "See every transaction as it happens",
    description: "Track incoming payments the moment they hit the blockchain. Get instant alerts and full visibility into all wallet activity.",
    benefits: [
      "Confirm payments in real-time",
      "Alert your users instantly",
      "Catch issues before they escalate",
      "Full transaction history at your fingertips"
    ],
  },
  {
    icon: ChainIcon,
    title: "Multi-Chain Support",
    subtitle: "Accept payments on any network your customers prefer",
    description: "Support 50+ blockchain networks including Ethereum, Tron, BSC, Polygon, and more. One integration, endless possibilities.",
    benefits: [
      "Never turn away a customer",
      "Expand to new markets instantly",
      "Reduce dependency on single networks",
      "Future-proof your payment stack"
    ],
  },
  {
    icon: ShieldIcon,
    title: "Enterprise-Grade Security",
    subtitle: "Sleep soundly knowing your funds are protected",
    description: "Bank-grade security with multi-signature wallets, HSM integration, and comprehensive audit logging. Your security is our priority.",
    benefits: [
      "Multi-sig protection for large wallets",
      "Hardware security for private keys",
      "Complete audit trail for compliance",
      "24/7 threat monitoring"
    ],
  },
  {
    icon: ApiIcon,
    title: "Developer-Friendly APIs",
    subtitle: "Integrate in hours, not weeks",
    description: "RESTful APIs, webhooks, and SDK libraries for popular languages. Comprehensive docs mean less time reading, more time building.",
    benefits: [
      "Go live in under a day",
      "Copy-paste code examples",
      "Real-time webhook notifications",
      "Dedicated developer support"
    ],
  },
];

const userBenefits = [
  {
    stat: "90%",
    label: "Less reconciliation time",
    description: "Automated tracking means your finance team can focus on growth, not spreadsheets."
  },
  {
    stat: "24/7",
    label: "Payment acceptance",
    description: "Accept payments around the clock without manual intervention."
  },
  {
    stat: "50+",
    label: "Supported networks",
    description: "Your customers pay how they want, you receive funds where you want."
  },
  {
    stat: "<1min",
    label: "Payment detection",
    description: "Know about incoming payments before your coffee gets cold."
  },
];

export function ProductContent() {
  const isDark = useDarkMode();

  return (
    <PageWrapper>
      <SiteHeader activePage="product" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className={cn("absolute -top-40 right-0 h-[500px] w-[500px] rounded-full blur-3xl", isDark ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10" : "bg-gradient-to-br from-blue-500/5 to-cyan-500/5")} />
          <div className={cn("absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full blur-3xl", isDark ? "bg-gradient-to-br from-cyan-500/10 to-blue-500/10" : "bg-gradient-to-br from-cyan-500/5 to-blue-500/5")} />
        </div>
        <div className="relative text-center">
          <div className={cn("mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2", isDark ? "border-blue-500/20 bg-blue-500/10" : "border-blue-500/30 bg-blue-500/10")}>
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className={cn("text-sm font-medium", isDark ? "text-cyan-300" : "text-blue-600")}>Built for scale, designed for simplicity</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Stop Wrestling with
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Crypto Payment Complexity</span>
          </h1>
          <p className={cn("mx-auto mt-6 max-w-2xl text-lg leading-8", isDark ? "text-slate-400" : "text-slate-600")}>
            CryptoRails handles the hard parts of crypto payments so you can focus on what matters: growing your business. From wallet generation to fund consolidation, we have got you covered.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90">
              Start Accepting Payments
            </Link>
            <Link href="/how-it-works" className={cn("group flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium transition", isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-300 text-slate-600 hover:bg-slate-100")}>
              See How It Works
              <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* User Benefits Stats */}
      <section className={cn("border-y", isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-100/50")}>
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {userBenefits.map((benefit) => (
              <div key={benefit.label} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">{benefit.stat}</div>
                <div className={cn("mt-1 font-semibold", isDark ? "text-slate-200" : "text-slate-700")}>{benefit.label}</div>
                <p className={cn("mt-2 text-sm", isDark ? "text-slate-500" : "text-slate-500")}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Everything You Need to Accept Crypto</h2>
          <p className={cn("mx-auto mt-4 max-w-2xl", isDark ? "text-slate-400" : "text-slate-600")}>
            Purpose-built features that solve real problems for businesses accepting cryptocurrency payments
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className={cn("group relative rounded-2xl border p-8 transition", isDark ? "border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 hover:border-slate-700" : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg")}>
              <div className={cn("absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100", isDark ? "bg-gradient-to-br from-blue-500/5 to-cyan-500/5" : "bg-gradient-to-br from-blue-500/5 to-cyan-500/5")} />
              <div className="relative">
                <feature.icon className="h-12 w-12" />
                <h3 className={cn("mt-6 text-xl font-semibold", isDark ? "text-slate-100" : "text-slate-800")}>{feature.title}</h3>
                <p className={cn("mt-1 text-sm font-medium", isDark ? "text-cyan-400" : "text-cyan-600")}>{feature.subtitle}</p>
                <p className={cn("mt-4 text-sm leading-6", isDark ? "text-slate-400" : "text-slate-600")}>{feature.description}</p>
                <ul className="mt-6 space-y-3">
                  {feature.benefits.map((benefit) => (
                    <li key={benefit} className={cn("flex items-start gap-3 text-sm", isDark ? "text-slate-300" : "text-slate-600")}>
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Helps Section */}
      <section className={cn("border-t", isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-100/50")}>
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">From Chaos to Clarity</h2>
              <p className={cn("mt-4 text-lg", isDark ? "text-slate-400" : "text-slate-600")}>
                Managing crypto payments used to mean juggling spreadsheets, manual reconciliation, and sleepless nights worrying about missed transactions.
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={cn("font-semibold", isDark ? "text-slate-200" : "text-slate-700")}>Before CryptoRails</h3>
                    <p className={cn("mt-1 text-sm", isDark ? "text-slate-500" : "text-slate-500")}>Hours of manual work tracking which wallet belongs to which customer. Funds scattered across dozens of addresses.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={cn("font-semibold", isDark ? "text-slate-200" : "text-slate-700")}>With CryptoRails</h3>
                    <p className={cn("mt-1 text-sm", isDark ? "text-slate-500" : "text-slate-500")}>Automated wallet generation, instant payment tracking, and funds consolidated exactly where you need them.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={cn("relative rounded-2xl border p-8", isDark ? "border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50" : "border-slate-200 bg-white")}>
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-2xl" />
              <div className="relative">
                <div className={cn("text-sm font-medium uppercase tracking-wider", isDark ? "text-slate-500" : "text-slate-500")}>What Our Users Say</div>
                <blockquote className={cn("mt-4 text-lg leading-relaxed", isDark ? "text-slate-300" : "text-slate-600")}>
                  &ldquo;We used to spend 20 hours a week on reconciliation. Now it is automatic. CryptoRails paid for itself in the first month.&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500" />
                  <div>
                    <div className={cn("font-semibold", isDark ? "text-slate-200" : "text-slate-700")}>Finance Director</div>
                    <div className={cn("text-sm", isDark ? "text-slate-500" : "text-slate-500")}>Leading Crypto Exchange</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className={cn("relative overflow-hidden rounded-3xl p-12 text-center", isDark ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/20" : "bg-gradient-to-r from-blue-600/10 to-cyan-600/10")}>
          <div className="relative">
            <h2 className="text-3xl font-bold">Ready to Simplify Your Crypto Payments?</h2>
            <p className={cn("mx-auto mt-4 max-w-xl", isDark ? "text-slate-400" : "text-slate-600")}>
              Join businesses that have already transformed their crypto payment operations with CryptoRails.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
                Talk to Sales
              </Link>
              <Link href="/developers" className={cn("rounded-lg border px-6 py-3 font-medium transition", isDark ? "border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-800" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50")}>
                View Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageWrapper>
  );
}
