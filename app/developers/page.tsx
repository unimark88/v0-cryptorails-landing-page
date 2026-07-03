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
    siteName: "CryptoRails",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CryptoRails Developer Documentation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CryptoRails Developer Documentation - Crypto Payment API",
    description: "REST API reference, SDK libraries, and integration guides for CryptoRails.",
    images: ["/og-image.png"],
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// Developer Icons
function ApiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <defs>
        <linearGradient id="devGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path d="M8 6v6a4 4 0 0 1-4 4" stroke="url(#devGrad1)" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 6v6a4 4 0 0 0 4 4" stroke="url(#devGrad1)" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 42v-6a4 4 0 0 0-4-4" stroke="url(#devGrad1)" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 42v-6a4 4 0 0 1 4-4" stroke="url(#devGrad1)" strokeWidth="2" strokeLinecap="round" />
      <rect x="14" y="14" width="20" height="20" rx="2" fill="url(#devGrad1)" fillOpacity="0.1" stroke="url(#devGrad1)" strokeWidth="2" />
      <path d="M20 24h8M24 20v8" stroke="url(#devGrad1)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function WebhookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <defs>
        <linearGradient id="devGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="18" stroke="url(#devGrad2)" strokeWidth="2" />
      <circle cx="24" cy="10" r="4" fill="url(#devGrad2)" />
      <circle cx="12" cy="34" r="4" fill="url(#devGrad2)" />
      <circle cx="36" cy="34" r="4" fill="url(#devGrad2)" />
      <path d="M24 14v6l-8 10M24 20l8 10" stroke="url(#devGrad2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SdkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <defs>
        <linearGradient id="devGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="40" height="32" rx="4" stroke="url(#devGrad3)" strokeWidth="2" />
      <path d="M4 16h40" stroke="url(#devGrad3)" strokeWidth="2" />
      <circle cx="10" cy="12" r="2" fill="#ef4444" />
      <circle cx="16" cy="12" r="2" fill="#eab308" />
      <circle cx="22" cy="12" r="2" fill="#22c55e" />
      <path d="M12 26l6 4-6 4" stroke="url(#devGrad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 34h12" stroke="url(#devGrad3)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DocsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <defs>
        <linearGradient id="devGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="8" y="4" width="32" height="40" rx="3" stroke="url(#devGrad4)" strokeWidth="2" />
      <path d="M14 14h20M14 22h20M14 30h12" stroke="url(#devGrad4)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="36" cy="36" r="8" fill="url(#devGrad4)" fillOpacity="0.2" stroke="url(#devGrad4)" strokeWidth="2" />
      <path d="M36 32v8M32 36h8" stroke="url(#devGrad4)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const resources = [
  {
    icon: ApiIcon,
    title: "REST API",
    description: "Full-featured API for wallet generation, transactions, and fund management",
    link: "#api-reference",
    color: "from-blue-500/10 to-blue-600/10"
  },
  {
    icon: SdkIcon,
    title: "SDK Libraries",
    description: "Native libraries for Node.js, Python, Go, and PHP",
    link: "#sdk-libraries",
    color: "from-cyan-500/10 to-cyan-600/10"
  },
  {
    icon: WebhookIcon,
    title: "Webhooks",
    description: "Real-time notifications for payment events",
    link: "#webhooks",
    color: "from-blue-500/10 to-cyan-500/10"
  },
  {
    icon: DocsIcon,
    title: "Guides",
    description: "Step-by-step tutorials for common integrations",
    link: "#guides",
    color: "from-cyan-500/10 to-blue-500/10"
  },
];

const apiEndpoints = [
  {
    method: "POST",
    endpoint: "/v1/wallets",
    description: "Create a new deposit wallet for your customer",
    why: "Generate a unique address so you know exactly who paid",
    request: `{
  "network": "ethereum",
  "label": "user_123_deposit",
  "callback_url": "https://your-app.com/webhooks"
}`,
    response: `{
  "id": "wal_abc123",
  "address": "0x742d35Cc6634C0532925a3b844Bc9e7595f...",
  "network": "ethereum",
  "label": "user_123_deposit",
  "created_at": "2024-01-15T10:30:00Z"
}`,
  },
  {
    method: "GET",
    endpoint: "/v1/wallets/{wallet_id}",
    description: "Get wallet details and current balance",
    why: "Check if your customer has paid without refreshing block explorer",
    request: null,
    response: `{
  "id": "wal_abc123",
  "address": "0x742d35Cc6634C0532925a3b844Bc9e...",
  "network": "ethereum",
  "balance": "1000.00",
  "currency": "USDT",
  "last_activity": "2024-01-15T11:00:00Z"
}`,
  },
  {
    method: "GET",
    endpoint: "/v1/transactions",
    description: "List all transactions with filtering",
    why: "Get a complete history for reconciliation and reporting",
    request: null,
    response: `{
  "data": [
    {
      "id": "txn_xyz789",
      "wallet_id": "wal_abc123",
      "type": "deposit",
      "amount": "500.00",
      "currency": "USDT",
      "status": "confirmed",
      "tx_hash": "0x..."
    }
  ],
  "has_more": true
}`,
  },
  {
    method: "POST",
    endpoint: "/v1/consolidate",
    description: "Move funds from wallets to your treasury",
    why: "Collect funds from multiple wallets in one API call",
    request: `{
  "source_wallets": ["wal_abc123", "wal_def456"],
  "destination": "treasury_main",
  "amount": "all"
}`,
    response: `{
  "id": "cons_abc123",
  "status": "processing",
  "transactions": [
    { "from": "wal_abc123", "amount": "500.00", "tx_hash": "0x..." },
    { "from": "wal_def456", "amount": "300.00", "tx_hash": "0x..." }
  ]
}`,
  },
];

const sdkExamples = [
  {
    language: "Node.js",
    icon: "JS",
    iconColor: "bg-yellow-500",
    install: "npm install @cryptorails/sdk",
    code: `import { CryptoRails } from '@cryptorails/sdk';

const client = new CryptoRails(process.env.CRYPTORAILS_API_KEY);

// Generate a wallet for a new user
async function onUserSignup(userId: string) {
  const wallet = await client.wallets.create({
    network: 'ethereum',
    label: \`user_\${userId}_deposit\`
  });
  
  // Save wallet.address to your database
  await db.users.update(userId, { 
    depositAddress: wallet.address 
  });
  
  return wallet;
}

// Handle incoming payment webhook
client.webhooks.on('payment.confirmed', async (event) => {
  const { wallet_id, amount, currency } = event.data;
  
  // Credit user account
  await db.transactions.create({
    walletId: wallet_id,
    amount,
    currency,
    status: 'completed'
  });
  
  // Notify user
  await sendEmail(user.email, 'Payment received!');
});`,
  },
  {
    language: "Python",
    icon: "PY",
    iconColor: "bg-blue-500",
    install: "pip install cryptorails",
    code: `from cryptorails import CryptoRails
import os

client = CryptoRails(os.environ['CRYPTORAILS_API_KEY'])

# Generate a wallet for a new merchant
def setup_merchant(merchant_id: str):
    wallet = client.wallets.create(
        network='tron',  # Low fees for merchants
        label=f'merchant_{merchant_id}'
    )
    
    # Store the address
    db.merchants.update(merchant_id, {
        'deposit_address': wallet.address
    })
    
    return wallet

# Check merchant balance
def get_merchant_balance(wallet_id: str):
    wallet = client.wallets.get(wallet_id)
    return {
        'balance': wallet.balance,
        'currency': wallet.currency,
        'pending': wallet.pending_balance
    }

# Consolidate funds daily
def daily_consolidation():
    wallets = client.wallets.list(min_balance='100')
    
    result = client.consolidation.create(
        source_wallets=[w.id for w in wallets],
        destination='treasury_main'
    )
    
    return result`,
  },
  {
    language: "Go",
    icon: "GO",
    iconColor: "bg-cyan-500",
    install: "go get github.com/cryptorails/cryptorails-go",
    code: `package main

import (
    "context"
    "log"
    "os"
    
    cryptorails "github.com/cryptorails/cryptorails-go"
)

func main() {
    client := cryptorails.NewClient(os.Getenv("CRYPTORAILS_API_KEY"))
    ctx := context.Background()

    // Create wallet for exchange user
    wallet, err := client.Wallets.Create(ctx, &cryptorails.WalletParams{
        Network: "bsc",
        Label:   "exchange_user_deposit",
    })
    if err != nil {
        log.Fatal(err)
    }

    log.Printf("Wallet created: %s", wallet.Address)

    // List recent transactions
    txns, err := client.Transactions.List(ctx, &cryptorails.ListParams{
        Limit:  50,
        Status: "confirmed",
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, txn := range txns.Data {
        log.Printf("Transaction: %s %s", txn.Amount, txn.Currency)
    }
}`,
  },
];

const webhookEvents = [
  {
    event: "payment.received",
    description: "A payment has been detected on-chain (0 confirmations)",
    when: "Show pending status to user immediately",
    icon: "🔔"
  },
  {
    event: "payment.confirmed",
    description: "Payment has reached required confirmations",
    when: "Credit user account, fulfill order",
    icon: "✅"
  },
  {
    event: "consolidation.initiated",
    description: "Fund sweep has started processing",
    when: "Log for audit, update dashboard",
    icon: "📤"
  },
  {
    event: "consolidation.completed",
    description: "Funds successfully moved to treasury",
    when: "Update treasury balance, close batch",
    icon: "💰"
  },
  {
    event: "wallet.created",
    description: "New wallet address generated",
    when: "Sync with your user database",
    icon: "🆕"
  },
];

export default function DevelopersPage() {
  const isDark = true;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://cryptorails.tech" },
      { "@type": "ListItem", position: 2, name: "Developers", item: "https://cryptorails.tech/developers" },
    ],
  };

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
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
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-500/5 to-cyan-500/10 blur-3xl" />
        </div>
        <div className="relative text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Integrating Developer-First
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Crypto Payment Rails</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Everything you need to integrate crypto payments. Clear documentation, working code examples, and APIs designed by developers, for developers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#api-reference" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              View API Reference
            </a>
            <a href="#sdk-libraries" className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
              Get SDK
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource) => (
            <a 
              key={resource.title} 
              href={resource.link} 
              className="group rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6 transition hover:border-slate-700"
            >
              <resource.icon className="h-12 w-12" />
              <h3 className="mt-4 font-semibold text-slate-100">{resource.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{resource.description}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-cyan-400 group-hover:text-cyan-300">
                Learn more
                <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* API Reference */}
      <section id="api-reference" className="border-t border-slate-800 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
              <ApiIcon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">B2B Stablecoin Settlement API & SDKs</h2>
              <p className="text-slate-400">Everything you can do with CryptoRails, in one place</p>
            </div>
          </div>
          
          <div className="mt-12 space-y-8">
            {apiEndpoints.map((endpoint) => (
              <div key={endpoint.endpoint} className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                  <div className="flex items-center gap-4">
                    <span className={cn(
                      "rounded-lg px-3 py-1 text-xs font-bold",
                      endpoint.method === "POST" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                    )}>
                      {endpoint.method}
                    </span>
                    <code className="text-sm text-slate-300">{endpoint.endpoint}</code>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-slate-100">{endpoint.description}</h3>
                  <p className="mt-1 text-sm text-cyan-400">{endpoint.why}</p>
                  
                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    {endpoint.request && (
                      <div>
                        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Request</div>
                        <pre className="overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                          <code>{endpoint.request}</code>
                        </pre>
                      </div>
                    )}
                    <div className={endpoint.request ? "" : "lg:col-span-2"}>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Response</div>
                      <pre className="overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                        <code>{endpoint.response}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDK Libraries */}
      <section id="sdk-libraries" className="border-t border-slate-800 bg-slate-900/30 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <SdkIcon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Webhook Trigger Logic & Automation Workflows</h2>
              <p className="text-slate-400">Native libraries that feel right at home in your stack</p>
            </div>
          </div>
          
          <div className="mt-12 space-y-8">
            {sdkExamples.map((sdk) => (
              <div key={sdk.language} className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className={cn("flex h-8 w-8 items-center justify-center rounded text-xs font-bold text-white", sdk.iconColor)}>
                      {sdk.icon}
                    </span>
                    <span className="font-semibold text-slate-100">{sdk.language}</span>
                  </div>
                  <code className="rounded bg-slate-800 px-3 py-1 text-xs text-slate-400">{sdk.install}</code>
                </div>
                <pre className="overflow-x-auto p-6 text-xs text-slate-300 leading-relaxed">
                  <code>{sdk.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webhooks */}
      <section id="webhooks" className="border-t border-slate-800 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
              <WebhookIcon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Programmatic Token Tracking & Circulating Supply APIs</h2>
              <p className="text-slate-400">Get notified the instant something happens</p>
            </div>
          </div>
          
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {webhookEvents.map((webhook) => (
              <div key={webhook.event} className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{webhook.icon}</span>
                  <code className="rounded bg-cyan-500/10 px-2 py-1 text-sm font-semibold text-cyan-400">{webhook.event}</code>
                </div>
                <p className="mt-3 text-sm text-slate-400">{webhook.description}</p>
                <p className="mt-2 text-xs text-slate-500">Use case: {webhook.when}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
            <h3 className="font-semibold text-slate-100">Webhook Payload Example</h3>
            <p className="mt-1 text-sm text-slate-400">Every webhook includes everything you need to process the event</p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
              <code>{`{
  "id": "evt_abc123xyz",
  "event": "payment.confirmed",
  "created_at": "2024-01-15T10:30:00Z",
  "data": {
    "wallet_id": "wal_xyz789",
    "transaction_id": "txn_def456",
    "amount": "1000.00",
    "currency": "USDT",
    "network": "ethereum",
    "tx_hash": "0x742d35Cc6634C0532925a3b844Bc9e7595f...",
    "confirmations": 12,
    "from_address": "0x123...",
    "block_number": 18500000
  },
  "signature": "sha256=abc123..."  // Verify this!
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Authentication */}
      <section id="guides" className="border-t border-slate-800 bg-slate-900/30 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <DocsIcon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Getting Started</h2>
              <p className="text-slate-400">From zero to accepting payments in 15 minutes</p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
              <h3 className="flex items-center gap-2 font-semibold text-slate-100">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-500/20 text-xs font-bold text-blue-400">1</span>
                Get Your API Key
              </h3>
              <p className="mt-2 text-sm text-slate-400">Contact our team to receive your sandbox and production API keys.</p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                <code>{`# Store your API key securely
export CRYPTORAILS_API_KEY="cr_live_abc123..."`}</code>
              </pre>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
              <h3 className="flex items-center gap-2 font-semibold text-slate-100">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-500/20 text-xs font-bold text-blue-400">2</span>
                Make Your First Request
              </h3>
              <p className="mt-2 text-sm text-slate-400">Test the connection by creating a wallet.</p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                <code>{`curl -X POST "https://api.cryptorails.tech/v1/wallets" \\
  -H "Authorization: Bearer $CRYPTORAILS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"network": "ethereum", "label": "test_wallet"}'`}</code>
              </pre>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
              <h3 className="flex items-center gap-2 font-semibold text-slate-100">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-500/20 text-xs font-bold text-blue-400">3</span>
                Set Up Webhooks
              </h3>
              <p className="mt-2 text-sm text-slate-400">Configure your endpoint to receive payment notifications.</p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                <code>{`// Express.js webhook handler
app.post('/webhooks/cryptorails', (req, res) => {
  const event = req.body;
  
  if (event.event === 'payment.confirmed') {
    // Process the payment
    handlePayment(event.data);
  }
  
  res.status(200).send('OK');
});`}</code>
              </pre>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-6">
              <h3 className="flex items-center gap-2 font-semibold text-slate-100">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-500/20 text-xs font-bold text-blue-400">4</span>
                Go Live
              </h3>
              <p className="mt-2 text-sm text-slate-400">Switch to production keys and start accepting real payments.</p>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0a0a0a] p-4 text-xs text-slate-300">
                <code>{`# Sandbox (testing)
CRYPTORAILS_API_KEY="cr_test_..."

# Production (real money)
CRYPTORAILS_API_KEY="cr_live_..."`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <div className="relative">
            <h2 className="text-3xl font-bold">Ready to Start Building?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Get your API keys and start integrating CryptoRails today. Our team is here to help.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
                Get API Keys
              </Link>
              <Link href="/how-it-works" className="rounded-lg border border-slate-600 bg-slate-800/50 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
                How It Works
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
