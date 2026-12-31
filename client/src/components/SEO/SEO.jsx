import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
/* eslint-disable react-refresh/only-export-components */
import { businessName, email, officeLocations, phone, siteUrl } from "../../data/seoContent";

const imageUrl = `${siteUrl}/android-chrome-512x512.png`;
export const SEOCollectorContext = createContext(null);

function setMeta(selector, attr, value) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) tag.setAttribute(match[1], match[2]);
    document.head.appendChild(tag);
  }
  tag.setAttribute(attr, value);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export function localBusinessSchema(office = officeLocations[0]) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#${office.city.toLowerCase()}-office`,
    name: `${businessName} — ${office.name}`,
    url: siteUrl,
    image: imageUrl,
    telephone: phone,
    email,
    description:
      `Visa, immigration document, OCI, and Indian passport preparation support at the CAIALS ${office.name} in ${office.city}, California.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.streetAddress,
      addressLocality: office.city,
      addressRegion: "CA",
      postalCode: office.postalCode,
      addressCountry: "US",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`,
    areaServed: [
      { "@type": "City", name: office.city },
      { "@type": "AdministrativeArea", name: "Bay Area" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: businessName,
    url: `${siteUrl}/`,
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export default function SEO({ title, description, schema = [], robots = "index, follow" }) {
  const location = useLocation();
  const collectSEO = useContext(SEOCollectorContext);
  const canonicalPath = location.pathname === "/" ? "/" : location.pathname.replace(/\/+$/, "");
  const canonical = `${siteUrl}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const entries = useMemo(() => [websiteSchema(), ...officeLocations.map((office) => localBusinessSchema(office)), ...schema], [schema]);

  if (collectSEO) collectSEO({ title, description, robots, canonical, imageUrl, schema: entries });

  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[name="author"]', "content", businessName);
    setMeta('meta[name="robots"]', "content", robots);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta('meta[property="og:image"]', "content", imageUrl);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", imageUrl);
    setCanonical(canonical);

    document.querySelectorAll("script[data-seo-schema]").forEach((node) => node.remove());
    entries.forEach((entry) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoSchema = "true";
      script.text = JSON.stringify(entry);
      document.head.appendChild(script);
    });
  }, [canonical, description, entries, robots, title]);

  return null;
}
