"use client";

// HowItWorksContent component - client-side rendering for theme support
import Link from "next/link";
import { SiteHeader, SiteFooter, PageWrapper, useDarkMode } from "@/components/site-layout";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// Step Icons
function WalletGenerateIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="stepGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="8" y="16" width="48" height="32" rx="4" stroke="url(#stepGrad1)" strokeWidth="2" />
      <path d="M8 26h48" stroke="url(#stepGrad1)" strokeWidth="2" />
      <rect x="14" y="32" width="12" height="8" rx="2" fill="url(#stepGrad1)" fillOpacity="0.3" stroke="url(#stepGrad1)" strokeWidth="1.5" />
      <circle cx="48" cy="10" r="8" fill="url(#stepGrad1)" fillOpacity="0.2" stroke="url(#stepGrad1)" strokeWidth="2" />
      <path d="M48 6v8M44 10h8" stroke="url(#stepGrad1)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ReceivePaymentIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="stepGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="36" r="20" stroke="url(#stepGrad2)" strokeWidth="2" />
      <path d="M32 26v20" stroke="url(#stepGrad2)" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 38l8 8 8-8" stroke="url(#stepGrad2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="14" r="8" fill="url(#stepGrad2)" fillOpacity="0.3" stroke="url(#stepGrad2)" strokeWidth="1.5" />
      <circle cx="44" cy="14" r="8" fill="url(#stepGrad2)" fillOpacity="0.3" stroke="url(#stepGrad2)" strokeWidth="1.5" />
      <path d="M20 12v4M18 14h4" stroke="url(#stepGrad2)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M44 12v4M42 14h4" stroke="url(#stepGrad2)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MonitorVerifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="stepGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="6" y="10" width="52" height="36" rx="3" stroke="url(#stepGrad3)" strokeWidth="2" />
      <path d="M20 54h24M32 46v8" stroke="url(#stepGrad3)" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 28l8 6 10-10 12 8 8-6" stroke="url(#stepGrad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="52" cy="20" r="4" fill="#22c55e" />
      <path d="M50 20l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ConsolidateFundsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="stepGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="8" fill="url(#stepGrad4)" fillOpacity="0.3" stroke="url(#stepGrad4)" strokeWidth="2" />
      <circle cx="50" cy="14" r="8" fill="url(#stepGrad4)" fillOpacity="0.3" stroke="url(#stepGrad4)" strokeWidth="2" />
      <circle cx="14" cy="50" r="8" fill="url(#stepGrad4)" fillOpacity="0.3" stroke="url(#stepGrad4)" strokeWidth="2" />
      <rect x="26" y="26" width="24" height="24" rx="4" fill="url(#stepGrad4)" fillOpacity="0.2" stroke="url(#stepGrad4)" strokeWidth="2" />
      <path d="M22 14h8M42 14h-8M14 22v8M14 42v-8M50 22v8" stroke="url(#stepGrad4)" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 34v8M34 38h8" stroke="url(#stepGrad4)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const steps = [
  {
    number: "01",
    icon: WalletGenerateIcon,
    title: "Generate Unique Wallets",
    subtitle: "One click, infinite wallets",
    description: "Create a dedicated wallet address for each customer, invoice, or transaction.",
    userBenefit: "Your customers get a clean, dedicated payment experience. You get perfect transaction attribution.",
    features: ["Generate wallets via API in milliseconds", "Support for 50+ blockchain networks", "Automatic address validation", "Custom labels for easy tracking"],
    code: `const wallet = await cryptorails.wallets.create({
  network: "ethereum",
  label: "customer_12345"
});`
  },
  {
    number: "02",
    icon: ReceivePaymentIcon,
    title: "Receive Crypto Payments",
    subtitle: "Accept any crypto, any network",
    description: "Your customers pay using their preferred cryptocurrency. We detect it instantly.",
    userBenefit: "Never turn away a customer because you don't support their chain.",
    features: ["Automatic payment detection", "Multi-currency support", "Real-time exchange rates", "Configurable confirmation thresholds"],
    code: `{
  "event": "payment.received",
  "amount": "1000.00",
  "currency": "USDT",
  "network": "tron"
}`
  },
  {
    number: "03",
    icon: MonitorVerifyIcon,
    title: "Monitor & Verify",
    subtitle: "Real-time visibility into every transaction",
    description: "Watch payments arrive in real-time. Get instant notifications.",
    userBenefit: "No more refreshing block explorers. Get push notifications the moment funds arrive.",
    features: ["Live transaction dashboard", "Instant webhook notifications", "Multi-confirmation tracking", "Complete audit trail"],
    code: `cryptorails.on("payment.confirmed", (event) => {
  markOrderAsPaid(event.data.wallet_id);
  sendConfirmationEmail(event.data.customer_id);
});`
  },
  {
    number: "04",
    icon: ConsolidateFundsIcon,
    title: "Consolidate to Treasury",
    subtitle: "Your funds, automatically organized",
    description: "Set your rules, and watch funds automatically flow into your central treasury.",
    userBenefit: "Wake up to consolidated funds. No manual sweeping. No missed transactions.",
    features: ["Automatic sweep rules", "Gas-optimized batching", "Multi-sig treasury support", "Scheduled consolidations"],
    code: `await cryptorails.consolidation.configure({
  threshold: "100 USDT",
  schedule: "daily",
  destination: "treasury_main"
});`
  },
];

const comparisonData = [
  { task: "Wallet generation", without: "Manual, error-prone", with: "API call, instant" },
  { task: "Payment tracking", without: "Block explorer refreshing", with: "Real-time webhooks" },
  { task: "Reconciliation", without: "Spreadsheet nightmares", with: "Automatic attribution" },
  { task: "Fund consolidation", without: "Manual transfers", with: "Scheduled automation" },
];

export function HowItWorksContent() {
  const isDark = useDarkMode();

  return (
    <PageWrapper>
      <SiteHeader activePage="how-it-works" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className={cn("absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full blur-3xl", isDark ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/5" : "bg-gradient-to-br from-blue-500/5 to-cyan-500/3")} />
        </div>
        <div className="relative text-center">
          <div className={cn("mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2", isDark ? "border-cyan-500/20 bg-cyan-500/10" : "border-cyan-500/30 bg-cyan-500/10")}>
            <span className={cn("text-sm font-medium", isDark ? "text-cyan-300" : "text-cyan-600")}>Simple 4-step process</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            From Zero to Accepting Crypto
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">In One Afternoon</span>
          </h1>
          <div className="mx-auto mt-8 max-w-4xl">
            <div className={cn("space-y-4 text-xs leading-6 sm:text-sm sm:leading-7", isDark ? "text-slate-400" : "text-slate-600")}>
              <p>No blockchain expertise required. No complex infrastructure to manage. Just a simple API that handles everything from wallet creation to fund consolidation.</p>
              <p>Integrating cryptocurrency payments has traditionally required specialized blockchain knowledge, dedicated infrastructure, and months of development. CryptoRails eliminates these barriers with a complete, production-ready payment infrastructure you can integrate in a single afternoon.</p>
              <p>Whether you are a payment processor, exchange, or marketplace, our four-step process remains the same: generate segregated wallets through our API, receive real-time webhook notifications when payments arrive, track every transaction with complete audit trails, and automatically consolidate funds to your treasury on your schedule.</p>
              <p>The entire process is secured by enterprise-grade infrastructure with 99.99% uptime, multi-signature security, and compliance-ready reporting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="space-y-24">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-full hidden h-24 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-500/50 to-transparent lg:block" />
              )}
              
              <div className={cn("grid gap-12 lg:grid-cols-2 lg:gap-16 items-center", index % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                <div>
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xl font-bold text-white shadow-lg shadow-cyan-500/25">
                      {step.number}
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold">{step.title}</h2>
                      <p className={cn(isDark ? "text-cyan-400" : "text-cyan-600")}>{step.subtitle}</p>
                    </div>
                  </div>
                  <p className={cn("mt-6 text-lg", isDark ? "text-slate-400" : "text-slate-600")}>{step.description}</p>
                  
                  <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
                    <div className="flex items-start gap-3">
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-green-300">{step.userBenefit}</p>
                    </div>
                  </div>

                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {step.features.map((feature) => (
                      <li key={feature} className={cn("flex items-center gap-2 text-sm", isDark ? "text-slate-300" : "text-slate-600")}>
                        <svg className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative">
                  <div className={cn("rounded-2xl border p-8", isDark ? "border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800/50" : "border-slate-200 bg-white")}>
                    <div className="mb-6 flex justify-center">
                      <step.icon className="h-32 w-32" />
                    </div>
                    <pre className={cn("overflow-x-auto rounded-lg p-4 text-xs", isDark ? "bg-[#0a0a0a] text-slate-300" : "bg-slate-100 text-slate-700")}>
                      <code>{step.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className={cn("border-t", isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-100/50")}>
        <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">The Difference is Night and Day</h2>
            <p className={cn("mt-4", isDark ? "text-slate-400" : "text-slate-600")}>See how CryptoRails transforms your payment operations</p>
          </div>
          <div className={cn("mt-12 overflow-hidden rounded-2xl border", isDark ? "border-slate-800" : "border-slate-200")}>
            <table className="w-full">
              <thead>
                <tr className={cn("border-b", isDark ? "border-slate-800 bg-slate-900/50" : "border-slate-200 bg-slate-100")}>
                  <th className={cn("px-6 py-4 text-left text-sm font-semibold", isDark ? "text-slate-300" : "text-slate-700")}>Task</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-red-400">Without CryptoRails</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-green-400">With CryptoRails</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row) => (
                  <tr key={row.task} className={cn("border-b last:border-b-0", isDark ? "border-slate-800" : "border-slate-200")}>
                    <td className={cn("px-6 py-4 font-medium", isDark ? "text-slate-200" : "text-slate-700")}>{row.task}</td>
                    <td className={cn("px-6 py-4 text-sm", isDark ? "text-slate-500" : "text-slate-500")}>{row.without}</td>
                    <td className={cn("px-6 py-4 text-sm", isDark ? "text-slate-300" : "text-slate-600")}>{row.with}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className={cn("relative overflow-hidden rounded-3xl p-12 text-center", isDark ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/20" : "bg-gradient-to-r from-blue-600/10 to-cyan-600/10")}>
          <div className="relative">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className={cn("mx-auto mt-4 max-w-xl", isDark ? "text-slate-400" : "text-slate-600")}>
              Most teams integrate CryptoRails in less than a day. Let us show you how easy it can be.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
                Talk to Sales
              </Link>
              <Link href="/developers" className={cn("rounded-lg border px-6 py-3 font-medium transition", isDark ? "border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-800" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50")}>
                Read the Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageWrapper>
  );
}
