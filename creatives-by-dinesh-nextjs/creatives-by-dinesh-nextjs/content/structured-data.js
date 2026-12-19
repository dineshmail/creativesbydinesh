export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "name": "Creatives by Dinesh",
      "description": "Freelance graphic design: brand identity, social media designs, catalogue and packaging, website UI/UX and photo editing.",
      "areaServed": "Worldwide",
      "serviceType": [
        "Graphic Design",
        "Social Media Design",
        "Brand Identity",
        "Packaging Design",
        "Website UI/UX Design",
        "Photo Editing"
      ],
      "founder": {
        "@type": "Person",
        "name": "Dinesh",
        "jobTitle": "Freelance Graphic Designer"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What services does Creatives by Dinesh offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Graphic design, social media designs, catalogue and brand identity, website UI/UX design and photo editing."
          }
        },
        {
          "@type": "Question",
          "name": "How do I start a project?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send a short brief through the contact form. Dinesh replies with the scope, timeline and price, and work begins once you approve."
          }
        },
        {
          "@type": "Question",
          "name": "How are timelines handled?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every project gets a clear schedule agreed before work starts, with delivery dates set at the outset and kept to."
          }
        },
        {
          "@type": "Question",
          "name": "Who is this portfolio for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Founders, marketing teams and small businesses that need brand, social, packaging or web visuals that look professional and are ready to publish."
          }
        }
      ]
    }
  ]
};
