// Helper to generate breadcrumb schema for pages
export const generateBreadcrumbSchema = (items: BreadcrumbItem[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

export interface BreadcrumbItem {
  name: string;
  url: string;
}

// Sitelinks searchbox schema
export const generateSitelinksSearchboxSchema = (siteUrl: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
};

// FAQ Schema
export const generateFAQSchema = (faqs: FAQItem[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
};

export interface FAQItem {
  question: string;
  answer: string;
}

// Service schema
export const generateServiceSchema = (service: ServiceItem) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    image: service.image,
    areaServed: service.areaServed || "IN",
    availableLanguage: ["en"],
  };
};

export interface ServiceItem {
  name: string;
  description: string;
  url: string;
  image: string;
  areaServed?: string;
}
