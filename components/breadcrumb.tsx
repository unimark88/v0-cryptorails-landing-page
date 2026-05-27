interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Pre-defined breadcrumb configurations for each page
export const breadcrumbs = {
  home: [
    { name: "Home", url: "https://cryptorails.tech" },
  ],
  product: [
    { name: "Home", url: "https://cryptorails.tech" },
    { name: "Product", url: "https://cryptorails.tech/product" },
  ],
  howItWorks: [
    { name: "Home", url: "https://cryptorails.tech" },
    { name: "How It Works", url: "https://cryptorails.tech/how-it-works" },
  ],
  solutions: [
    { name: "Home", url: "https://cryptorails.tech" },
    { name: "Solutions", url: "https://cryptorails.tech/solutions" },
  ],
  developers: [
    { name: "Home", url: "https://cryptorails.tech" },
    { name: "Developers", url: "https://cryptorails.tech/developers" },
  ],
  faq: [
    { name: "Home", url: "https://cryptorails.tech" },
    { name: "FAQ", url: "https://cryptorails.tech/faq" },
  ],
};
