import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Crypto Payment Gateway Works | 4-Step Process | CryptoRails",
  description: "Learn how CryptoRails crypto payment gateway works: generate wallets, receive crypto payments, monitor transactions in real-time, and automatically consolidate funds to treasury.",
  keywords: [
    "how crypto payment gateway works",
    "crypto payment process",
    "cryptocurrency payment flow",
    "wallet generation API",
    "blockchain payment monitoring",
    "fund consolidation workflow",
    "USDT payment processing steps",
    "crypto payment integration guide",
    "payment gateway workflow",
    "cryptocurrency deposit process"
  ],
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    title: "How CryptoRails Crypto Payment Gateway Works",
    description: "4 simple steps to accept and manage cryptocurrency payments: Generate wallets, receive payments, monitor transactions, and consolidate funds.",
    url: "https://cryptorails.tech/how-it-works",
    type: "website",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const steps = [
  {
    number: "01",
    title: "Generate Wallets",
    description: "Create unique deposit wallet addresses for each user, merchant, invoice, or transaction flow.",
    details: [
      "Programmatically generate unlimited wallet addresses via API",
      "Support for multiple blockchain networks (Ethereum, Tron, BSC, Polygon, etc.)",
      "Each wallet is cryptographically secured and uniquely identifiable",
      "Wallet addresses are instantly available for receiving payments",
      "Full audit trail of all generated wallets"
    ],
  },
  {
    number: "02",
    title: "Receive Crypto Payments",
    description: "Accept payments in USDT, BTC, ETH, and other supported digital assets across multiple blockchain networks.",
    details: [
      "Support for 50+ blockchain networks and major cryptocurrencies",
      "USDT, USDC, BTC, ETH, and other stablecoin support",
      "Automatic detection of incoming transactions",
      "Configurable confirmation thresholds per network",
      "Real-time exchange rate monitoring"
    ],
  },
  {
    number: "03",
    title: "Monitor & Verify",
    description: "Track blockchain activity and confirm incoming payments in real time with full operational visibility.",
    details: [
      "Real-time transaction monitoring dashboard",
      "Webhook notifications for payment events",
      "Multi-confirmation tracking for security",
      "Detailed transaction history and reporting",
      "API access to all transaction data"
    ],
  },
  {
    number: "04",
    title: "Consolidate Funds",
    description: "Automatically consolidate funds into a secure treasury wallet for simpler reconciliation and treasury management.",
    details: [
      "Configurable automatic sweep rules",
      "Gas-optimized batch consolidation",
      "Multi-signature treasury wallet support",
      "Scheduled or threshold-based consolidation",
      "Complete audit trail of all fund movements"
    ],
  },
];

const integrationMethods = [
  {
    title: "REST API",
    description: "Full-featured RESTful API with comprehensive endpoints for wallet generation, transaction monitoring, and fund management.",
    code: `// Generate a new deposit wallet
const response = await fetch('https://api.cryptorails.tech/v1/wallets', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    network: 'ethereum',
    label: 'user_123_deposit'
  })
});`,
  },
  {
    title: "Webhooks",
    description: "Receive real-time notifications for payment events, confirmations, and fund movements directly to your application.",
    code: `// Webhook payload for incoming payment
{
  "event": "payment.received",
  "data": {
    "wallet_id": "wal_abc123",
    "amount": "1000.00",
    "currency": "USDT",
    "network": "ethereum",
    "tx_hash": "0x...",
    "confirmations": 12
  }
}`,
  },
  {
    title: "SDK Libraries",
    description: "Native SDK libraries for popular programming languages including Node.js, Python, Go, and PHP for faster integration.",
    code: `// Node.js SDK example
import { CryptoRails } from '@cryptorails/sdk';

const client = new CryptoRails('YOUR_API_KEY');

const wallet = await client.wallets.create({
  network: 'tron',
  label: 'merchant_deposit'
});

console.log(wallet.address);`,
  },
];

export default function HowItWorksPage() {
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
            <Link href="/how-it-works" className="text-sm font-medium text-blue-400">How it works</Link>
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
            How Our Crypto Payment
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Gateway Works</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Four simple steps to accept, monitor, and manage cryptocurrency payments at scale. From wallet generation to treasury consolidation, we handle the complexity.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={step.number} className={cn("grid gap-8 lg:grid-cols-2 lg:gap-12", index % 2 === 1 && "lg:flex-row-reverse")}>
              <div className={cn(index % 2 === 1 && "lg:order-2")}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-lg font-bold text-white">
                    {step.number}
                  </span>
                  <h2 className="text-2xl font-bold">{step.title}</h2>
                </div>
                <p className="mt-4 text-lg text-slate-400">{step.description}</p>
                <ul className="mt-6 space-y-3">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-slate-300">
                      <svg className="mt-1 h-5 w-5 flex-shrink-0 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("rounded-xl border border-slate-800 bg-slate-900/50 p-8", index % 2 === 1 && "lg:order-1")}>
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20">
                      <span className="text-4xl font-bold text-cyan-400">{step.number}</span>
                    </div>
                    <p className="text-lg font-semibold text-slate-100">{step.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Integration Methods */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight">Multiple Integration Options</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          Choose the integration method that best fits your technical requirements
        </p>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {integrationMethods.map((method) => (
            <div key={method.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-xl font-semibold text-slate-100">{method.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{method.description}</p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                <code>{method.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Start Processing Payments Today</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Get started with CryptoRails and begin accepting cryptocurrency payments in minutes.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              Contact Sales
            </Link>
            <Link href="/developers" className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
              Read Documentation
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
