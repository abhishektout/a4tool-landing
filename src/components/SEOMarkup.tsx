// Server Component — no "use client" needed, renders only a <script> tag.
import { brand } from "@/lib/brand";

export default function SEOMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://a4tool.com/#software",
        name: `${brand.name} ${brand.product}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        url: brand.baseUrl,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "49.00",
          description: "Per employee per month (billed annually)",
          priceValidUntil: "2027-03-31",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          ratingCount: "412",
          bestRating: "5",
          worstRating: "1",
        },
        featureList: [
          "Indian Payroll Processing",
          "Biometric Attendance Integration",
          "PF ESI Statutory Compliance",
          "Form 16 Generation",
          "Leave Management",
          "IT Asset Tracking",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://a4tool.com/#organization",
        name: brand.orgName,
        url: brand.baseUrl,
        logo: {
          "@type": "ImageObject",
          url: brand.logoUrl,
          width: 200,
          height: 200,
        },
        sameAs: [
          "https://www.linkedin.com/company/a4tool",
          "https://twitter.com/a4tool",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9999999999",
          contactType: "sales",
          email: "compliance@a4tool.com",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://a4tool.com/#website",
        url: brand.baseUrl,
        name: `${brand.name} ${brand.product}`,
        description:
          "Enterprise-grade HRMS and payroll software for Indian businesses",
        publisher: { "@id": "https://a4tool.com/#organization" },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://a4tool.com/?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is A4Tool HRMS compliant with Indian payroll laws?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. A4Tool automates 100% compliant Indian payroll including PF, ESI, PT, TDS, and Form 16 generation, updated for every Budget.",
            },
          },
          {
            "@type": "Question",
            name: "How much does A4Tool HRMS cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A4Tool starts at ₹49 per employee per month (billed annually). Custom enterprise pricing is available for organisations with 500+ employees.",
            },
          },
          {
            "@type": "Question",
            name: "Does A4Tool integrate with biometric attendance devices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. A4Tool supports integration with all major biometric and RFID attendance hardware brands via a universal API connector.",
            },
          },
          {
            "@type": "Question",
            name: "Can I try A4Tool HRMS for free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. A4Tool offers a same-day sandbox account and a complimentary statutory audit. Sign up to get started.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
