import type { Metadata } from "next";
import { ProductContent } from "./product-content";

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

export default function ProductPage() {
  return <ProductContent />;
}
