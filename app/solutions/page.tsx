import type { Metadata } from "next";
import { SolutionsContent } from "./solutions-content";

export const metadata: Metadata = {
  title: "Crypto Payment Solutions by Industry | Payment Gateway Use Cases | CryptoRails",
  description: "Discover CryptoRails crypto payment solutions for payment processors, OTC desks, trading platforms, marketplaces, gaming, and fintech. Industry-specific cryptocurrency payment infrastructure.",
  keywords: [
    "crypto payment solutions",
    "payment processor crypto gateway",
    "OTC desk crypto infrastructure",
    "trading platform crypto payments",
    "marketplace crypto payments",
    "gaming crypto payments",
    "fintech crypto integration",
    "enterprise crypto solutions",
    "crypto payment use cases",
    "industry crypto payments"
  ],
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Crypto Payment Solutions for Every Industry - CryptoRails",
    description: "Industry-specific cryptocurrency payment solutions for payment processors, exchanges, marketplaces, gaming platforms, and fintech companies.",
    url: "https://cryptorails.tech/solutions",
    type: "website",
  },
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
