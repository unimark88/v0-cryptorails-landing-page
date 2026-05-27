import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Crypto Payment API Documentation | Developer Resources | CryptoRails",
  description: "CryptoRails developer documentation: REST API reference, webhook integration, SDK libraries, and code examples for integrating cryptocurrency payment gateway functionality.",
  keywords: [
    "crypto payment API",
    "cryptocurrency payment integration",
    "USDT payment API",
    "blockchain payment API",
    "crypto webhook integration",
    "payment gateway SDK",
    "crypto API documentation",
    "wallet generation API",
    "cryptocurrency developer tools",
    "payment API reference"
  ],
  alternates: {
    canonical: "/developers",
  },
  openGraph: {
    title: "CryptoRails Developer Documentation - Crypto Payment API",
    description: "Complete API documentation, SDK libraries, and integration guides for building with CryptoRails cryptocurrency payment infrastructure.",
    url: "https://cryptorails.tech/developers",
    type: "website",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const apiEndpoints = [
  {
    method: "POST",
    endpoint: "/v1/wallets",
    description: "Generate a new deposit wallet address",
    example: `{
  "network": "ethereum",
  "label": "user_123_deposit",
  "callback_url": "https://your-app.com/webhooks"
}`,
  },
  {
    method: "GET",
    endpoint: "/v1/wallets/{wallet_id}",
    description: "Retrieve wallet details and balance",
    example: `{
  "id": "wal_abc123",
  "address": "0x...",
  "network": "ethereum",
  "balance": "1000.00",
  "currency": "USDT"
}`,
  },
  {
    method: "GET",
    endpoint: "/v1/transactions",
    description: "List all transactions with filtering",
    example: `{
  "data": [
    {
      "id": "txn_xyz789",
      "wallet_id": "wal_abc123",
      "type": "deposit",
      "amount": "500.00",
      "status": "confirmed"
    }
  ]
}`,
  },
  {
    method: "POST",
    endpoint: "/v1/consolidate",
    description: "Initiate fund consolidation to treasury",
    example: `{
  "source_wallets": ["wal_abc123", "wal_def456"],
  "destination": "treasury_main",
  "amount": "all"
}`,
  },
];

const sdkExamples = [
  {
    language: "Node.js",
    install: "npm install @cryptorails/sdk",
    code: `import { CryptoRails } from '@cryptorails/sdk';

const client = new CryptoRails('YOUR_API_KEY');

// Generate a new wallet
const wallet = await client.wallets.create({
  network: 'ethereum',
  label: 'user_deposit_001'
});

console.log('Wallet address:', wallet.address);

// Monitor for payments
client.on('payment.received', (event) => {
  console.log('Payment received:', event.amount, event.currency);
});`,
  },
  {
    language: "Python",
    install: "pip install cryptorails",
    code: `from cryptorails import CryptoRails

client = CryptoRails('YOUR_API_KEY')

# Generate a new wallet
wallet = client.wallets.create(
    network='tron',
    label='merchant_deposit'
)

print(f'Wallet address: {wallet.address}')

# Get wallet balance
balance = client.wallets.get_balance(wallet.id)
print(f'Balance: {balance.amount} {balance.currency}')`,
  },
  {
    language: "Go",
    install: "go get github.com/cryptorails/cryptorails-go",
    code: `package main

import (
    "fmt"
    cryptorails "github.com/cryptorails/cryptorails-go"
)

func main() {
    client := cryptorails.NewClient("YOUR_API_KEY")

    // Generate a new wallet
    wallet, err := client.Wallets.Create(&cryptorails.WalletParams{
        Network: "bsc",
        Label:   "payment_wallet",
    })

    if err != nil {
        panic(err)
    }

    fmt.Printf("Wallet address: %s\\n", wallet.Address)
}`,
  },
];

const webhookEvents = [
  {
    event: "payment.received",
    description: "Triggered when a payment is detected on a wallet address",
  },
  {
    event: "payment.confirmed",
    description: "Triggered when a payment reaches the required confirmation threshold",
  },
  {
    event: "consolidation.initiated",
    description: "Triggered when a fund consolidation process begins",
  },
  {
    event: "consolidation.completed",
    description: "Triggered when funds have been successfully consolidated to treasury",
  },
  {
    event: "wallet.created",
    description: "Triggered when a new wallet address is generated",
  },
];

const resources = [
  {
    title: "API Reference",
    description: "Complete REST API documentation with request/response examples",
    link: "#api-reference",
  },
  {
    title: "SDK Libraries",
    description: "Official client libraries for Node.js, Python, Go, and PHP",
    link: "#sdk-libraries",
  },
  {
    title: "Webhooks Guide",
    description: "Learn how to receive real-time notifications for payment events",
    link: "#webhooks",
  },
  {
    title: "Integration Examples",
    description: "Code samples and tutorials for common integration patterns",
    link: "#examples",
  },
];

export default function DevelopersPage() {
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
            <Link href="/solutions" className="text-sm font-medium text-slate-300 hover:text-white transition">Solutions</Link>
            <Link href="/developers" className="text-sm font-medium text-blue-400">Developers</Link>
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
            Developer
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Documentation</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Everything you need to integrate CryptoRails into your application. RESTful APIs, SDK libraries, webhooks, and comprehensive guides.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource) => (
            <a key={resource.title} href={resource.link} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700 hover:bg-slate-900">
              <h3 className="font-semibold text-slate-100">{resource.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{resource.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* API Reference */}
      <section id="api-reference" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight">API Reference</h2>
        <p className="mt-4 text-slate-400">RESTful API endpoints for wallet management, transactions, and fund consolidation.</p>
        
        <div className="mt-8 space-y-6">
          {apiEndpoints.map((endpoint) => (
            <div key={endpoint.endpoint} className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
              <div className="flex items-center gap-4 border-b border-slate-800 px-6 py-4">
                <span className={cn(
                  "rounded px-2 py-1 text-xs font-bold",
                  endpoint.method === "POST" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                )}>
                  {endpoint.method}
                </span>
                <code className="text-sm text-slate-300">{endpoint.endpoint}</code>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-400">{endpoint.description}</p>
                <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                  <code>{endpoint.example}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SDK Libraries */}
      <section id="sdk-libraries" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight">SDK Libraries</h2>
        <p className="mt-4 text-slate-400">Official client libraries for popular programming languages.</p>
        
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {sdkExamples.map((sdk) => (
            <div key={sdk.language} className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
              <div className="border-b border-slate-800 px-6 py-4">
                <h3 className="font-semibold text-slate-100">{sdk.language}</h3>
                <code className="mt-1 block text-xs text-slate-500">{sdk.install}</code>
              </div>
              <pre className="overflow-x-auto p-4 text-xs text-slate-300">
                <code>{sdk.code}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Webhooks */}
      <section id="webhooks" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight">Webhooks</h2>
        <p className="mt-4 text-slate-400">Receive real-time notifications for payment events and system updates.</p>
        
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Event</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Description</th>
              </tr>
            </thead>
            <tbody>
              {webhookEvents.map((webhook) => (
                <tr key={webhook.event} className="border-b border-slate-800 last:border-b-0">
                  <td className="px-6 py-4">
                    <code className="rounded bg-slate-800 px-2 py-1 text-xs text-cyan-400">{webhook.event}</code>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{webhook.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="font-semibold text-slate-100">Webhook Payload Example</h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
            <code>{`{
  "id": "evt_abc123",
  "event": "payment.confirmed",
  "created_at": "2024-01-15T10:30:00Z",
  "data": {
    "wallet_id": "wal_xyz789",
    "transaction_id": "txn_def456",
    "amount": "1000.00",
    "currency": "USDT",
    "network": "ethereum",
    "tx_hash": "0x...",
    "confirmations": 12
  }
}`}</code>
          </pre>
        </div>
      </section>

      {/* Authentication */}
      <section id="examples" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight">Authentication</h2>
        <p className="mt-4 text-slate-400">All API requests require authentication using your API key.</p>
        
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="font-semibold text-slate-100">API Key Authentication</h3>
          <p className="mt-2 text-sm text-slate-400">Include your API key in the Authorization header of all requests:</p>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
            <code>{`curl -X GET "https://api.cryptorails.tech/v1/wallets" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}</code>
          </pre>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Ready to Start Building?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Contact us to get your API keys and start integrating CryptoRails today.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              Get API Keys
            </Link>
            <Link href="/how-it-works" className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
              How It Works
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
