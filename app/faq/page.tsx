import type { Metadata } from "next";
import Link from "next/link";

const faqs = [
  {
    category: "General",
    questions: [
      {
        question: "What is a crypto payment gateway?",
        answer: "A crypto payment gateway is a platform that enables businesses to accept cryptocurrency payments such as USDT, BTC, ETH, and other digital assets. It handles wallet generation, transaction monitoring, payment verification, and fund management, allowing businesses to seamlessly integrate cryptocurrency payments into their operations."
      },
      {
        question: "What is CryptoRails?",
        answer: "CryptoRails is an enterprise-grade crypto payment gateway and wallet infrastructure platform. We provide businesses with the tools to generate segregated wallet addresses, monitor blockchain transactions in real-time, and automatically consolidate funds into a secure treasury wallet. Our platform supports 50+ blockchain networks and is used by payment processors, exchanges, marketplaces, and fintech companies worldwide."
      },
      {
        question: "Who uses CryptoRails?",
        answer: "CryptoRails is used by a diverse range of businesses including crypto payment processors, OTC desks, trading platforms and exchanges, e-commerce marketplaces, gaming platforms, and fintech companies. Any business that needs to accept, manage, or process cryptocurrency payments at scale can benefit from our infrastructure."
      },
    ]
  },
  {
    category: "Payments & Currencies",
    questions: [
      {
        question: "Does CryptoRails support USDT payments?",
        answer: "Yes, CryptoRails fully supports USDT (Tether) payments across multiple blockchain networks including Ethereum (ERC-20), Tron (TRC-20), BNB Smart Chain (BEP-20), Polygon, and more. USDT is one of our most commonly used currencies for business transactions due to its stability and widespread adoption."
      },
      {
        question: "What cryptocurrencies does CryptoRails support?",
        answer: "CryptoRails supports a wide range of cryptocurrencies including USDT, USDC, BTC, ETH, BNB, MATIC, TRX, and many more. We support tokens and native currencies across 50+ blockchain networks. Contact us for a complete list of supported assets for your specific use case."
      },
      {
        question: "What blockchain networks are supported?",
        answer: "We support 50+ blockchain networks including Ethereum, Tron, BNB Smart Chain, Polygon, Arbitrum, Optimism, Avalanche, Solana, and many others. Our multi-chain infrastructure allows businesses to accept payments on the networks their customers prefer."
      },
      {
        question: "How fast are payment confirmations?",
        answer: "Payment detection is near-instant once a transaction appears on the blockchain. Confirmation times vary by network - Ethereum typically requires 12-15 confirmations (about 3 minutes), Tron requires 19 confirmations (about 1 minute), and BSC requires 15 confirmations (about 45 seconds). You can configure confirmation thresholds based on your risk tolerance."
      },
    ]
  },
  {
    category: "Technical & Integration",
    questions: [
      {
        question: "How does CryptoRails work?",
        answer: "CryptoRails works in four simple steps: 1) Generate unique wallet addresses for each user, merchant, or transaction via our API. 2) Accept cryptocurrency payments to these segregated wallets. 3) Monitor and verify incoming payments in real-time with webhook notifications. 4) Automatically consolidate funds from multiple wallets into your central treasury wallet based on configurable rules."
      },
      {
        question: "How long does integration take?",
        answer: "Most businesses can complete a basic integration within a few hours using our REST API and SDK libraries. We provide comprehensive documentation, code examples, and dedicated support to help you get up and running quickly. More complex integrations with custom requirements typically take 1-2 weeks."
      },
      {
        question: "What APIs and SDKs are available?",
        answer: "We provide a comprehensive REST API with full documentation, webhook support for real-time event notifications, and official SDK libraries for Node.js, Python, Go, and PHP. Our APIs cover wallet generation, transaction monitoring, balance queries, fund consolidation, and reporting."
      },
      {
        question: "Can I automate fund consolidation?",
        answer: "Yes, CryptoRails includes powerful automated fund consolidation features. You can configure rules to automatically sweep funds from segregated wallets into your central treasury wallet based on balance thresholds, time schedules, or manual triggers. Our gas-optimized batching helps minimize transaction fees."
      },
    ]
  },
  {
    category: "Security & Compliance",
    questions: [
      {
        question: "How secure is CryptoRails?",
        answer: "CryptoRails implements enterprise-grade security measures including encrypted key storage, multi-signature wallet support, hardware security module (HSM) integration, comprehensive audit logging, and 24/7 monitoring. We follow industry best practices for cryptocurrency custody and regularly undergo security audits."
      },
      {
        question: "Do you provide audit trails?",
        answer: "Yes, CryptoRails maintains comprehensive audit trails for all wallet generation, transactions, and fund movements. Every action is timestamped and logged, providing full transparency for compliance, accounting, and reconciliation purposes. You can access audit logs via our API or dashboard."
      },
      {
        question: "Is CryptoRails compliant with regulations?",
        answer: "CryptoRails provides infrastructure that helps businesses maintain regulatory compliance. Our segregated wallet architecture provides clear fund attribution, our audit trails support AML/KYC requirements, and our reporting tools help with tax and accounting obligations. However, regulatory compliance ultimately depends on how you use our platform and your jurisdiction."
      },
    ]
  },
  {
    category: "Pricing & Support",
    questions: [
      {
        question: "How much does CryptoRails cost?",
        answer: "CryptoRails offers flexible pricing based on transaction volume and feature requirements. We provide competitive rates with no hidden fees. Contact our sales team for a customized quote based on your specific needs and expected volume."
      },
      {
        question: "What support options are available?",
        answer: "We offer multiple support tiers including email support, dedicated account management for enterprise clients, and 24/7 technical support for critical issues. Our documentation covers most common integration questions, and our team is always available to help with complex requirements."
      },
      {
        question: "Do you offer a test environment?",
        answer: "Yes, we provide a full-featured sandbox environment for development and testing. The sandbox uses testnet networks so you can test your integration without using real funds. All API endpoints and features available in production are also available in the sandbox."
      },
    ]
  },
];

export const metadata: Metadata = {
  title: "Crypto Payment Gateway FAQ | Common Questions Answered | CryptoRails",
  description: "Find answers to frequently asked questions about CryptoRails crypto payment gateway: USDT payments, wallet infrastructure, API integration, security, pricing, and more.",
  keywords: [
    "crypto payment gateway FAQ",
    "USDT payment questions",
    "cryptocurrency payment help",
    "crypto API FAQ",
    "wallet infrastructure questions",
    "crypto payment integration help",
    "blockchain payment FAQ",
    "payment gateway support",
    "crypto payment answers",
    "USDT gateway questions"
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions - CryptoRails Crypto Payment Gateway",
    description: "Get answers to common questions about cryptocurrency payments, API integration, supported currencies, security, and more.",
    url: "https://cryptorails.tech/faq",
    type: "website",
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-lg border border-slate-800 bg-slate-900/30">
      <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-left">
        <span className="font-medium text-slate-100">{question}</span>
        <svg className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="border-t border-slate-800 px-6 py-4">
        <p className="text-sm leading-6 text-slate-400">{answer}</p>
      </div>
    </details>
  );
}

export default function FAQPage() {
  const isDark = true;

  // Generate FAQ schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.flatMap(category => 
      category.questions.map(faq => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      }))
    ),
  };

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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
            <Link href="/developers" className="text-sm font-medium text-slate-300 hover:text-white transition">Developers</Link>
            <Link href="/faq" className="text-sm font-medium text-blue-400">FAQ</Link>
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
            Frequently Asked
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Questions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Find answers to common questions about CryptoRails crypto payment gateway, USDT payments, API integration, security, and more.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="mx-auto max-w-4xl px-6 pb-20 lg:px-8">
        <div className="space-y-12">
          {faqs.map((category) => (
            <div key={category.category}>
              <h2 className="mb-6 text-xl font-semibold text-slate-100">{category.category}</h2>
              <div className="space-y-3">
                {category.questions.map((faq) => (
                  <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Still Have Questions?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Our team is here to help. Contact us for personalized answers to your specific requirements.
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
