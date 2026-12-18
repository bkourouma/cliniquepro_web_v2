// Date (ISO) de dernière modification réelle du contenu de chaque page : alimente <lastmod> du sitemap
// et « dateModified » des données structurées. À changer page par page, seulement quand son contenu change vraiment
// (une fausse fraîcheur est pénalisée) ; une nouvelle page s'ajoute ici avec sa date de création.
//
// Pas de date unique pour tout le site : les pages légales n'ont pas changé le même jour que l'accueil.

import { SITE_UPDATED } from "./site";

export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-11-21",
  "/fonctionnalites": "2026-10-16",
  "/tarifs": "2026-10-16",
  "/faq": "2026-10-16",
  "/a-propos": "2026-12-18",
  "/contact": "2026-11-04",
  "/wiki": "2026-11-04",
  // Les 10 domaines du wiki (/wiki/<domaine>) : repris de la clé « /wiki/* »
  "/wiki/*": "2026-10-16",
  // Pages d'intention (profils, fonctions, page locale) et guides : date de création, à faire évoluer quand leur contenu change
  "/logiciel-gestion-clinique-cote-ivoire": "2026-10-16",
  "/logiciel-cabinet-medical": "2026-11-04",
  "/logiciel-centre-de-sante": "2026-10-16",
  "/logiciel-ophtalmologie": "2026-11-04",
  "/logiciel-rendez-vous-medicaux": "2026-10-16",
  "/dossier-patient-informatise": "2026-10-16",
  "/facturation-assurance-clinique": "2026-11-22",
  "/logiciel-clinique-hors-connexion": "2026-10-16",
  "/logiciel-clinique-mobile-money": "2026-11-04",
  "/guides": "2026-11-04",
  "/guides/logiciel-clinique-saas-ou-sur-mesure": "2026-10-16",
  "/guides/guide-logiciel-de-gestion-de-cabinet-medical": "2026-12-16",
  "/guides/actu-sante-numerique-des-professionnels-decideurs-publics-d-": "2026-12-17",
  // Pages légales : dates affichées en bas de page (mentions légales : raison sociale ajoutée le 18 décembre 2026)
  "/mentions-legales": "2026-12-18",
  "/confidentialite": "2026-10-23",
};

/** Date de dernière modification d'une page ; à défaut, la date générale du site. */
export function pageUpdated(path: string): string {
  if (PAGE_UPDATED[path]) return PAGE_UPDATED[path];
  if (path.startsWith("/wiki/") && PAGE_UPDATED["/wiki/*"]) return PAGE_UPDATED["/wiki/*"];
  return SITE_UPDATED;
}
