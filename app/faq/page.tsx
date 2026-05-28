import type { Metadata } from "next";
import Link from "next/link";

const faqs = [
  {
    category: "What are crypto payment rails and how do they work?",
    icon: "🚀",
    questions: [
      {
        question: "What is CryptoRails and who is it for?",
        answer: "CryptoRails is a crypto payment infrastructure platform that helps businesses accept cryptocurrency payments at scale. We handle wallet generation, transaction monitoring, and fund consolidation so you can focus on your core business. Our platform is used by payment processors, exchanges, marketplaces, gaming platforms, and fintech companies."
      },
      {
        question: "How quickly can I start accepting crypto payments?",
        answer: "Most businesses integrate CryptoRails in less than a day. Our REST API and SDK libraries are designed to be developer-friendly, with copy-paste code examples and comprehensive documentation. You can test in our sandbox environment immediately and go live once you're ready."
      },
      {
        question: "Do I need blockchain expertise to use CryptoRails?",
        answer: "No. CryptoRails abstracts away the complexity of blockchain infrastructure. You work with simple API calls - we handle the nodes, wallets, transaction monitoring, and consolidation behind the scenes. If you can make HTTP requests, you can use CryptoRails."
      },
    ]
  },
  {
    category: "How secure is a non-custodial crypto payment infrastructure?",
    icon: "💰",
    questions: [
      {
        question: "Which cryptocurrencies can I accept?",
        answer: "CryptoRails supports USDT, USDC, BTC, ETH, BNB, MATIC, TRX, and many other cryptocurrencies across 50+ blockchain networks including Ethereum, Tron, BSC, Polygon, Arbitrum, Optimism, and Avalanche. USDT is our most popular currency due to its price stability."
      },
      {
        question: "How fast will I know when a payment arrives?",
        answer: "Payment detection is near-instant. The moment a transaction appears on the blockchain, we detect it and can notify you via webhook. Final confirmation times vary by network - Ethereum takes about 3 minutes, Tron about 1 minute, and BSC about 45 seconds."
      },
      {
        question: "What happens if a customer sends the wrong amount?",
        answer: "CryptoRails tracks exactly what was sent to each wallet address. You'll see the actual amount received and can handle discrepancies according to your business rules - whether that's accepting partial payments, requesting the remainder, or issuing refunds."
      },
      {
        question: "Can I accept payments from any country?",
        answer: "Yes. Cryptocurrency payments are borderless by nature. Your customers only need a crypto wallet - no bank account required. This makes CryptoRails ideal for businesses with global customer bases, especially in regions with limited banking infrastructure."
      },
    ]
  },
  {
    category: "How do CryptoRails fees compare to traditional merchant gateways?",
    icon: "⚙️",
    questions: [
      {
        question: "What are segregated wallets and why do they matter?",
        answer: "Segregated wallets mean each customer, invoice, or transaction gets its own unique deposit address. This eliminates the confusion of shared wallets and makes reconciliation automatic. You always know exactly who paid what, without manual tracking or spreadsheets."
      },
      {
        question: "How does automatic fund consolidation work?",
        answer: "You set rules (like 'sweep when balance exceeds $100' or 'consolidate daily'), and CryptoRails automatically moves funds from individual wallets to your central treasury. Our system optimizes for gas fees by batching transactions when possible."
      },
      {
        question: "What are webhooks and why should I use them?",
        answer: "Webhooks are real-time notifications we send to your server when events happen - like when a payment is received or confirmed. Instead of constantly checking for payments, you just wait for us to tell you. This is faster, more reliable, and uses fewer resources."
      },
    ]
  },
  {
    category: "Can these crypto rails integrate with corporate accounting software?",
    icon: "🔒",
    questions: [
      {
        question: "How secure is my money with CryptoRails?",
        answer: "We implement enterprise-grade security: encrypted key storage, multi-signature wallet support, hardware security modules (HSM), comprehensive audit logging, and 24/7 monitoring. Large balances can be protected with multi-sig requirements, meaning multiple approvals are needed for withdrawals."
      },
      {
        question: "Do you store my private keys?",
        answer: "Yes, but with bank-grade security. Private keys are encrypted at rest using industry-standard encryption, stored in secure enclaves, and never exposed through our API. For enterprises requiring custody of their own keys, we offer dedicated infrastructure options."
      },
      {
        question: "How do you help with regulatory compliance?",
        answer: "CryptoRails provides comprehensive audit trails for all transactions, exportable reports for regulators and auditors, and segregated accounting that supports AML/KYC requirements. However, regulatory compliance ultimately depends on your jurisdiction and how you use the platform."
      },
      {
        question: "What happens if CryptoRails goes down?",
        answer: "Our infrastructure is designed for 99.99% uptime with redundancy across multiple providers. Even if our API is temporarily unavailable, funds in wallets remain safe on-chain. Once we're back, transaction history syncs automatically. We also provide a status page for real-time updates."
      },
    ]
  },
  {
    category: "Pricing & Getting Started",
    icon: "📋",
    questions: [
      {
        question: "How much does CryptoRails cost?",
        answer: "Pricing is based on transaction volume and features needed. We offer competitive rates with no hidden fees. Contact our sales team for a customized quote - we're transparent about costs and happy to work within your budget."
      },
      {
        question: "Is there a free trial or sandbox?",
        answer: "Yes! We provide a full-featured sandbox environment using testnet networks. You can test your entire integration without real funds. All API endpoints and features available in production are also available in the sandbox."
      },
      {
        question: "What support do you offer?",
        answer: "We offer email support for all customers, dedicated account management for enterprise clients, and 24/7 technical support for critical issues. Our documentation covers most integration questions, and our team is always available for complex requirements."
      },
      {
        question: "How do I get started?",
        answer: "Contact our sales team to discuss your needs and get API keys. We'll set you up with sandbox access immediately so you can start testing. Most teams complete their integration within a week and go live shortly after."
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
    <details className="group rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 transition hover:border-slate-700">
      <summary className="flex cursor-pointer items-center justify-between px-6 py-5 text-left">
        <span className="font-medium text-slate-100 pr-4">{question}</span>
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 transition group-open:rotate-180 group-open:bg-cyan-500/20">
          <svg className="h-4 w-4 text-slate-400 group-open:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </summary>
      <div className="border-t border-slate-800 px-6 py-5">
        <p className="text-sm leading-relaxed text-slate-400">{answer}</p>
      </div>
    </details>
  );
}

function QuestionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      <defs>
        <linearGradient id="faqGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" stroke="url(#faqGrad)" strokeWidth="2" />
      <path d="M24 24a8 8 0 1 1 10 7.75V36" stroke="url(#faqGrad)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="44" r="3" fill="url(#faqGrad)" />
    </svg>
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://cryptorails.tech" },
      { "@type": "ListItem", position: 2, name: "FAQ", item: "https://cryptorails.tech/faq" },
    ],
  };

  return (
    <div className={cn("min-h-screen", isDark ? "bg-[#050816] text-slate-100" : "bg-slate-50 text-slate-800")}>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
      <section className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-500/10 to-cyan-500/5 blur-3xl" />
        </div>
        <div className="relative text-center">
          <div className="mx-auto mb-8 flex justify-center">
            <QuestionIcon className="h-20 w-20" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">About Crypto Rails</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Everything you need to know about CryptoRails. Can not find what you are looking for? Our team is always happy to help.
          </p>
        </div>

        {/* Quick category navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {faqs.map((category) => (
            <a
              key={category.category}
              href={`#${category.category.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <span>{category.icon}</span>
              {category.category}
            </a>
          ))}
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="mx-auto max-w-4xl px-6 pb-20 lg:px-8">
        <div className="space-y-16">
          {faqs.map((category) => (
            <div key={category.category} id={category.category.toLowerCase().replace(/\s+/g, '-')} className="scroll-mt-24">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-2xl">
                  {category.icon}
                </span>
                <h2 className="text-2xl font-bold text-slate-100">{category.category}</h2>
              </div>
              <div className="space-y-4">
                {category.questions.map((faq) => (
                  <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="border-t border-slate-800 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10">
                <svg className="h-7 w-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-100">Email Support</h3>
              <p className="mt-2 text-sm text-slate-400">Get a response within 24 hours</p>
              <Link href="/#contact" className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:text-cyan-300">
                Send us a message
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10">
                <svg className="h-7 w-7 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-100">Documentation</h3>
              <p className="mt-2 text-sm text-slate-400">Technical guides and API reference</p>
              <Link href="/developers" className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:text-cyan-300">
                Read the docs
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-800/30 p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/10">
                <svg className="h-7 w-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-100">Talk to Sales</h3>
              <p className="mt-2 text-sm text-slate-400">Get a personalized demo</p>
              <Link href="/#contact" className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:text-cyan-300">
                Schedule a call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-12 text-center">
          <div className="relative">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Join businesses that trust CryptoRails for their crypto payment infrastructure.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/#contact" className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90">
                Contact Sales
              </Link>
              <Link href="/how-it-works" className="rounded-lg border border-slate-600 bg-slate-800/50 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-800">
                See How It Works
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
