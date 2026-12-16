import React from 'react';
import { Helmet } from 'react-helmet-async';
import { personalData } from '../../data/personalData';

export const SEOHead = ({ title, description, keywords, image, canonicalUrl }) => {
  const siteTitle =
    title || `${personalData.name} | Full-Stack Python, Django & React Developer in Purnia, Bihar`;
  const siteDesc =
    description ||
    "Naresh Kumar is a Full-Stack Python, Django & React Developer and BCA student at Vidya Vihar Institute of Technology (VVIT), Purnia, Bihar, and Full Stack Developer Intern at CRMS TECH. Explore his portfolio, projects, GitHub, and LinkedIn.";
  const siteKeywords =
    keywords ||
    "Naresh Kumar, Naresh Dev, Naresh Kumar Purnia, Naresh Kumar Bihar, Naresh Kumar VVIT, Vidya Vihar Institute of Technology, Naresh Kumar CRMS TECH, Python Django Developer Purnia, React Developer Bihar";
  const siteImage = image || "https://www.nareshdev.in/images/og-banner.png";
  const url = canonicalUrl || "https://www.nareshdev.in/";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.nareshdev.in/#website",
        "url": "https://www.nareshdev.in/",
        "name": personalData.brandName,
        "description": siteDesc,
        "inLanguage": "en-IN"
      },
      {
        "@type": "Person",
        "@id": "https://www.nareshdev.in/#person",
        "name": personalData.name,
        "alternateName": [personalData.brandName, "Naresh Dev"],
        "url": url,
        "image": siteImage,
        "jobTitle": personalData.title,
        "description": siteDesc,
        "email": personalData.contact.email,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Purnia",
          "addressRegion": "Bihar",
          "addressCountry": "IN"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Purnia (Purnea), Bihar, India"
        },
        "alumniOf": {
          "@type": "EducationalOrganization",
          "name": "Vidya Vihar Institute of Technology (VVIT)",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Purnia",
            "addressRegion": "Bihar",
            "addressCountry": "IN"
          }
        },
        "worksFor": {
          "@type": "Organization",
          "name": "CRMS TECH"
        },
        "sameAs": [
          personalData.socialLinks.linkedin,
          personalData.socialLinks.github
        ],
        "knowsAbout": [
          "Python",
          "Django",
          "Django REST Framework",
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "MySQL",
          "PostgreSQL",
          "REST APIs",
          "Razorpay Integration",
          "Mobile-First Web Applications"
        ]
      }
    ]
  };

  return (
    <Helmet>
      {/* Basic HTML Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDesc} />
      <meta name="keywords" content={siteKeywords} />
      <meta name="author" content={personalData.name} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={personalData.brandName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDesc} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:image:alt" content={`${personalData.name} — ${personalData.title} in Purnia, Bihar`} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDesc} />
      <meta name="twitter:image" content={siteImage} />

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};
