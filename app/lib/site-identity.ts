export const siteUrl = "https://respire.my";
export const description = "Respire is a developer and forester working on air quality forecasts for Sabah’s schools, environmental reporting and greener travel at Universiti Malaysia Sabah.";

export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: siteUrl,
  name: "Respire",
  description,
  inLanguage: "en-MY",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Respire",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#person` },
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Respire",
    alternateName: "RimunAce",
    url: siteUrl,
    jobTitle: "Developer and Forester",
    description: "Developer and Forester with a degree in Tropical Forestry (Technology & Industries).",
    knowsAbout: ["Tropical forestry", "Software development", "Air quality monitoring", "Environmental reporting"],
    email: "hi@respire.my",
    sameAs: ["https://github.com/RimunAce"],
  },
};
