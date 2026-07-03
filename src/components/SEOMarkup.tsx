"use client";

export default function SEOMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://a4tool.com/#software",
        "name": "A4Tool HRMS",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "49.00",
          "description": "Per employee per month (billed annually)"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "412"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://a4tool.com/#organization",
        "name": "A4Tool",
        "url": "https://a4tool.com",
        "logo": "https://a4tool.com/logo.png",
        "sameAs": [
          "https://www.linkedin.com/company/a4tool",
          "https://twitter.com/a4tool"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9999999999",
          "contactType": "sales",
          "email": "compliance@a4tool.com",
          "areaServed": "IN",
          "availableLanguage": ["en", "hi"]
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
