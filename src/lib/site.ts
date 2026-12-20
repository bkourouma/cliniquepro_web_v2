// Coordonnées et identité légale, centralisées ici (pied de page, contact, WhatsApp, mentions légales).
// Éditeur : Alliance Consultants (identité légale reprise de immotopia.cloud, même éditeur). Adresse e-mail dédiée à CliniquePro.

export const SITE_NAME = "CliniquePro";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cliniquepro.cloud";
// Adresse de connexion à l'application (variable NEXT_PUBLIC_APP_URL pour la changer)
export const APP_LOGIN_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://cliniquepro.allianceconsultants.net/demo-login";

// Date (ISO) de la dernière mise à jour générale du contenu (llms.txt, pages sans date propre). La date de chaque page
// est dans src/lib/dates.ts : <lastmod> du sitemap et « dateModified » des données structurées en dépendent. À faire
// évoluer quand le contenu change vraiment (une fausse fraîcheur est pénalisée).
export const SITE_UPDATED = "2026-10-16";

/** Adresse absolue d'un chemin du site (« / » donne l'adresse racine, sans barre finale). */
export function absoluteUrl(path = "/") {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

// Mesure d'audience : Umami, hébergé par Alliance Consultants (sans cookie, sans adresse IP conservée). L'identifiant du site
// est public (il figure dans le HTML servi) ; `domains` limite le comptage au vrai site : ni le développement local ni un aperçu
// ne gonflent les chiffres. Si le site change d'adresse, `domains` doit changer avec elle (sinon plus rien n'est compté).
export const analytics = {
  scriptUrl: "https://analytics.allianceconsultants.net/script.js",
  websiteId: "a6623f9b-ed4b-4dc8-816e-32c25460f57d",
  domains: "cliniquepro.cloud",
};

export const contact = {
  phone: "+225 01 01 51 01 36",
  phoneHref: "tel:+2250101510136",
  whatsapp: "https://wa.me/2250101510136",
  whatsappMessage: "Bonjour CliniquePro, je souhaite en savoir plus sur votre logiciel de gestion de clinique.",
  email: "cliniquepro@allianceconsultants.net",
  city: "Abidjan, Côte d'Ivoire",
  // Adresse postale d'Alliance Consultants (boîte postale fournie par l'éditeur, décembre 2026). Aucun code postal
  // n'est publié : ne pas en inventer. Elle alimente le PostalAddress des données structurées et le texte affiché.
  address: {
    streetAddress: "23 BP 880 Abidjan 23",
    postOfficeBoxNumber: "23 BP 880",
    locality: "Abidjan",
    country: "CI",
    countryName: "Côte d'Ivoire",
  } as {
    locality: string;
    country: string;
    countryName: string;
    streetAddress?: string;
    postOfficeBoxNumber?: string;
    postalCode?: string;
  },
  // Adresse complète telle qu'affichée (pied de page, contact, à propos, llms.txt).
  postalLine: "23 BP 880 Abidjan 23, Côte d'Ivoire",
};

// Profils officiels de la marque (données structurées « sameAs » et pied de page)
export const social = {
  facebook: "https://www.facebook.com/profile.php?id=61590811132929",
};

export const legal = {
  publisher: "Alliance Consultants",
  // Raison sociale, création et identifiant d'entité : mêmes valeurs que sur allianceconsultants.net, pour que les moteurs
  // reconnaissent une seule et même société derrière tous les sites (publiées par le site de l'éditeur le 18 décembre 2026).
  publisherLegalName: "Alliance Computer Consultants",
  publisherFounded: "2003",
  publisherEntityId: "https://allianceconsultants.net#organization",
  publisherProfiles: [
    "https://www.linkedin.com/company/alliance-consultants-rci/",
    "https://www.facebook.com/ACC225",
    "https://www.youtube.com/@Envol_IA",
    "https://x.com/acc_225",
  ],
  rccm: "CI-ABJ-2014-B-20956",
  taxId: "1438224 S", // numéro de compte contribuable (CC)
  publicationDirector: "Baba KOUROUMA",
  publisherSite: "https://allianceconsultants.net",
  host: "Hostinger International Ltd.",
  hostAddress: "61 Lordou Vironos Street, 6023 Larnaca, Chypre",
  hostSite: "https://www.hostinger.com",
};

export function whatsappLink(message = contact.whatsappMessage) {
  return `${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
