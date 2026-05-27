"use client";

import Link from "next/link";
import { SiteHeader, SiteFooter, PageWrapper, useDarkMode } from "@/components/site-layout";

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
  { icon: ApiIcon, title: "REST API", description: "Full-featured API for wallet generation, transactions, and fund management", link: "#api-reference" },
  { icon: SdkIcon, title: "SDK Libraries", description: "Native libraries for Node.js, Python, Go, and PHP", link: "#sdk-libraries" },
  { icon: WebhookIcon, title: "Webhooks", description: "Real-time notifications for payment events", link: "#webhooks" },
  { icon: DocsIcon, title: "Guides", description: "Step-by-step tutorials for common integrations", link: "#guides" },
];

const apiEndpoints = [
  { method: "POST", endpoint: "/v1/wallets", description: "Create a new deposit wallet", why: "Generate a unique address so you know exactly who paid" },
  { method: "GET", endpoint: "/v1/wallets/{id}", description: "Get wallet details and balance", why: "Check if your customer has paid" },
  { method: "GET", endpoint: "/v1/transactions", description: "List all transactions", why: "Get complete history for reconciliation" },
  { method: "POST", endpoint: "/v1/consolidate", description: "Move funds to treasury", why: "Collect funds from multiple wallets" },
];

const webhookEvents = [
  { event: "payment.received", description: "Payment detected on-chain", when: "Show pending status", icon: "bell" },
  { event: "payment.confirmed", description: "Payment confirmed", when: "Credit user account", icon: "check" },
  { event: "consolidation.completed", description: "Funds moved to treasury", when: "Update treasury balance", icon: "dollar" },
];

export function DevelopersContent() {
  const isDark = useDarkMode();

  return (
    <PageWrapper>
      <SiteHeader activePage="developers" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className={cn("absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full blur-3xl", isDark ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/5" : "bg-gradient-to-br from-blue-500/5 to-cyan-500/3")} />
        </div>
        <div className="relative text-center">
          <div className={cn("mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2", isDark ? "border-blue-500/20 bg-blue-500/10" : "border-blue-500/30 bg-blue-500/10")}>
            <span className={cn("text-sm font-medium", isDark ? "text-cyan-300" : "text-blue-600")}>Developer Resources</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build with
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">CryptoRails API</span>
          </h1>
          <p className={cn("mx-auto mt-6 max-w-2xl text-lg leading-8", isDark ? "text-slate-400" : "text-slate-600")}>
            Everything you need to integrate crypto payments. RESTful APIs, webhooks, and SDK libraries for Node.js, Python, and Go.
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource) => (
            <a
              key={resource.title}
              href={resource.link}
              className={cn("group rounded-2xl border p-6 transition hover:border-cyan-500/50", isDark ? "border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30" : "border-slate-200 bg-white hover:shadow-lg")}
            >
              <resource.icon className="h-12 w-12" />
              <h3 className={cn("mt-4 text-lg font-semibold", isDark ? "text-slate-100" : "text-slate-800")}>{resource.title}</h3>
              <p className={cn("mt-2 text-sm", isDark ? "text-slate-400" : "text-slate-600")}>{resource.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* API Reference */}
      <section id="api-reference" className={cn("border-t py-20", isDark ? "border-slate-800 bg-slate-900/30" : "border-slate-200 bg-slate-50")}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">API Reference</h2>
          <p className={cn("mt-4 max-w-2xl", isDark ? "text-slate-400" : "text-slate-600")}>
            Simple REST endpoints for all your crypto payment needs
          </p>
          <div className="mt-12 space-y-6">
            {apiEndpoints.map((endpoint) => (
              <div key={endpoint.endpoint} className={cn("rounded-xl border p-6", isDark ? "border-slate-800 bg-slate-900/50" : "border-slate-200 bg-white")}>
                <div className="flex items-center gap-3">
                  <span className={cn("rounded px-2 py-1 text-xs font-bold", endpoint.method === "POST" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400")}>
                    {endpoint.method}
                  </span>
                  <code className={cn("text-sm font-mono", isDark ? "text-slate-300" : "text-slate-700")}>{endpoint.endpoint}</code>
                </div>
                <p className={cn("mt-3", isDark ? "text-slate-400" : "text-slate-600")}>{endpoint.description}</p>
                <p className={cn("mt-2 text-sm", isDark ? "text-cyan-400" : "text-cyan-600")}>{endpoint.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webhooks */}
      <section id="webhooks" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight">Webhook Events</h2>
        <p className={cn("mt-4 max-w-2xl", isDark ? "text-slate-400" : "text-slate-600")}>
          Get notified in real-time when important events happen
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {webhookEvents.map((event) => (
            <div key={event.event} className={cn("rounded-xl border p-6", isDark ? "border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30" : "border-slate-200 bg-white")}>
              <code className={cn("text-sm font-mono", isDark ? "text-cyan-400" : "text-cyan-600")}>{event.event}</code>
              <p className={cn("mt-3", isDark ? "text-slate-300" : "text-slate-700")}>{event.description}</p>
              <p className={cn("mt-2 text-sm", isDark ? "text-slate-500" : "text-slate-500")}>{event.when}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className={cn("relative overflow-hidden rounded-3xl p-12 text-center", isDark ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/20" : "bg-gradient-to-r from-blue-600/10 to-cyan-600/10")}>
          <h2 className="text-3xl font-bold">Ready to Start Building?</h2>
          <p className={cn("mx-auto mt-4 max-w-xl", isDark ? "text-slate-400" : "text-slate-600")}>
            Get your API keys and start integrating today
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
              Get API Access
            </Link>
            <Link href="/how-it-works" className={cn("rounded-lg border px-6 py-3 font-medium transition", isDark ? "border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-800" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50")}>
              View How It Works
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageWrapper>
  );
}
