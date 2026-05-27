import type { Metadata } from "next";
import { HowItWorksContent } from "./how-it-works-content";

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

// Step Icons with gradient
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
    description: "Create a dedicated wallet address for each customer, invoice, or transaction. No more shared wallets causing confusion.",
    userBenefit: "Your customers get a clean, dedicated payment experience. You get perfect transaction attribution.",
    features: [
      "Generate wallets via API in milliseconds",
      "Support for 50+ blockchain networks",
      "Automatic address validation",
      "Custom labels for easy tracking"
    ],
    code: `// Create a wallet for a new customer
const wallet = await cryptorails.wallets.create({
  network: "ethereum",
  label: "customer_12345"
});
// Returns: { address: "0x...", id: "wal_abc123" }`
  },
  {
    number: "02",
    icon: ReceivePaymentIcon,
    title: "Receive Crypto Payments",
    subtitle: "Accept any crypto, any network",
    description: "Your customers pay using their preferred cryptocurrency. We detect it instantly and notify you in real-time.",
    userBenefit: "Never turn away a customer because you don't support their chain. Accept USDT, BTC, ETH, and more.",
    features: [
      "Automatic payment detection",
      "Multi-currency support",
      "Real-time exchange rates",
      "Configurable confirmation thresholds"
    ],
    code: `// Webhook notification for incoming payment
{
  "event": "payment.received",
  "amount": "1000.00",
  "currency": "USDT",
  "network": "tron",
  "wallet_id": "wal_abc123",
  "confirmations": 19
}`
  },
  {
    number: "03",
    icon: MonitorVerifyIcon,
    title: "Monitor & Verify",
    subtitle: "Real-time visibility into every transaction",
    description: "Watch payments arrive in real-time. Get instant notifications. Know exactly what's happening across all your wallets.",
    userBenefit: "No more refreshing block explorers. Get push notifications the moment funds arrive.",
    features: [
      "Live transaction dashboard",
      "Instant webhook notifications",
      "Multi-confirmation tracking",
      "Complete audit trail"
    ],
    code: `// Subscribe to payment events
cryptorails.on("payment.confirmed", (event) => {
  // Update your database
  markOrderAsPaid(event.data.wallet_id);
  // Notify your customer
  sendConfirmationEmail(event.data.customer_id);
});`
  },
  {
    number: "04",
    icon: ConsolidateFundsIcon,
    title: "Consolidate to Treasury",
    subtitle: "Your funds, automatically organized",
    description: "Set your rules, and watch funds automatically flow from scattered wallets into your central treasury.",
    userBenefit: "Wake up to consolidated funds. No manual sweeping. No missed transactions. Just clean treasury management.",
    features: [
      "Automatic sweep rules",
      "Gas-optimized batching",
      "Multi-sig treasury support",
      "Scheduled consolidations"
    ],
    code: `// Configure automatic consolidation
await cryptorails.consolidation.configure({
  threshold: "100 USDT",  // Sweep when balance > 100
  schedule: "daily",      // Or: "hourly", "weekly"
  destination: "treasury_main",
  gas_optimization: true  // Batch for lower fees
});`
  },
];

const comparisonData = [
  { task: "Wallet generation", without: "Manual, error-prone", with: "API call, instant" },
  { task: "Payment tracking", without: "Block explorer refreshing", with: "Real-time webhooks" },
  { task: "Reconciliation", without: "Spreadsheet nightmares", with: "Automatic attribution" },
  { task: "Fund consolidation", without: "Manual transfers", with: "Scheduled automation" },
];

export default function HowItWorksPage() {
  return <HowItWorksContent />;
}
