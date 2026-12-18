---
type: rapport-seo
site: "cliniquepro-web.allianceconsultants.net"
nom: "CliniquePro"
date: 2026-12-18
source: audit-chantier
auteur: "Claude (Sonnet) — recherche référencement IA du 2026-12-18"
recommandations: 13
priorite_haute: 5
priorite_moyenne: 6
priorite_basse: 2
---

# Rapport SEO · cliniquepro-web.allianceconsultants.net · 18 décembre 2026

> Audit de l'identité de l'éditeur et de la visibilité dans les moteurs de réponse, fondé sur le code du dépôt (vérifié), des requêtes directes du 18 décembre, les constats Search Console du 12 décembre et un relevé externe (recherches web faites depuis les États-Unis, non recoupées). Rapport figé.

## Sommaire

1. Synthèse
2. Chiffres clés
3. Plan d'action
4. Analyse page par page
5. Site entier
6. Concurrence et objectifs
7. Mots-clés proposés
8. Annexes
9. Méthode et limites

## 1. Synthèse

Le site est techniquement sain : l'accueil répond 200, sans `noindex`, avec une adresse canonique sur elle-même, et les robots des IA reçoivent bien les pages (requêtes directes du 18 décembre, vérifié). Le blocage n'est donc pas dans le code. Search Console (12 décembre) montre une page d'accueil « explorée, actuellement non indexée », 6 pages indexées contre 27 non indexées, aucun lien externe connu de Google, 76 affichages et 2 clics en deux mois.

Le code avait un écart réel d'identité : l'éditeur n'était pas déclaré comme la même entité que sur allianceconsultants.net (ni raison sociale, ni année de création, ni profils, identifiant d'entité propre au site). Cet écart est corrigé dans cette pull request (R1 à R4). La page « À propos » ne portait pas non plus la phrase qui distingue CliniquePro de ses homonymes : ajoutée (R3).

Les trois actions les plus rentables restent hors du code : un domaine propre au site (R6), des fiches sur les comparateurs (R8) et des avis clients (R9). La recherche montre que les données structurées ont peu d'effet mesuré sur les IA ; ce correctif aide la cohérence, pas un classement. Aucun résultat n'est promis.

## 2. Chiffres clés

| Constat | Valeur | Origine |
|---|---|---|
| Accueil dans l'index Google (12 décembre) | « Explorée, actuellement non indexée » | Search Console, vérifié par le propriétaire |
| Pages indexées / non indexées | 6 / 27 | Search Console, 12 décembre |
| Liens externes connus de Google | Aucun | Search Console, 12 décembre |
| Affichages / clics sur deux mois | 76 / 2 | Search Console, 12 décembre |
| Demande d'indexation de l'accueil | Faite le 12 décembre, à relire entre le 19 et le 26 décembre | Propriétaire |
| Réponse de l'accueil aux requêtes directes | 200, sans `noindex`, canonique sur elle-même | Requête directe du 18 décembre, vérifié |
| Robots des IA | Reçoivent bien les pages | Requête directe du 18 décembre, vérifié |
| Fiches sur les comparateurs, avis, articles de presse | Aucun | Relevé externe, non recoupé |

## 3. Plan d'action

| N° | Priorité | Action | Recommandation | Page | Effort | Section |
|---|---|---|---|---|---|---|
| R1 | Haute | Technique | Déclarer l'éditeur comme la même entité qu'Alliance (fait dans cette pull request) | Site entier | petit | 5 |
| R6 | Haute | Technique | Donner un domaine propre au site (décision du propriétaire) | Site entier | moyen | 5 |
| R7 | Haute | Technique | Relire l'indexation de l'accueil dans Search Console entre le 19 et le 26 décembre | / | petit | 5 |
| R8 | Haute | Nouvelle page | Créer les fiches sur les comparateurs (propriétaire) | Hors site | important | 6 |
| R9 | Haute | Nouvelle page | Demander des avis clients réels (propriétaire) | Hors site | moyen | 6 |
| R2 | Moyenne | Ajouter du contenu | Afficher la raison sociale et l'année (fait dans cette pull request) | /a-propos, /mentions-legales | petit | 4 |
| R3 | Moyenne | Ajouter du contenu | Phrase qui distingue CliniquePro de ses homonymes sur /a-propos (fait dans cette pull request) | /a-propos | petit | 4 |
| R5 | Moyenne | Ajouter du contenu | Reprendre cette phrase sur l'accueil (reste à faire, voir R5) | / | petit | 4 |
| R10 | Moyenne | Nouvelle page | Presse locale et démonstration en vidéo sur YouTube | Hors site | important | 6 |
| R11 | Moyenne | Technique | Bing Webmaster Tools, IndexNow et réglage IA de Search Console | Site entier | petit | 5 |
| R12 | Moyenne | Nouvelle page | Une page par question d'acheteur | Nouvelle page | important | 6 |
| R4 | Basse | Technique | Raison sociale et année dans /llms.txt (fait dans cette pull request) | /llms.txt | petit | 5 |
| R13 | Basse | Technique | Corriger les fiches tierces existantes et fournir une adresse avec rue | Hors site | petit | 5 |

## 4. Analyse page par page

### 4.1 https://cliniquepro-web.allianceconsultants.net/

- **Constats (vérifiés dans le code)** : l'éditeur est cité sous son seul nom d'usage (« Alliance Consultants ») dans le héros, la section locale, la section solutions et l'appel final. La phrase qui distingue CliniquePro de ses homonymes n'y figure pas.
- **Diagnostic** : l'identité est lisible mais pas désambiguïsée.

#### R5 · Reprendre la phrase d'identité sur l'accueil

- **Type** : Priorité moyenne · Ajouter du contenu · effort petit
- **Page** : https://cliniquepro-web.allianceconsultants.net/
- **Mots-clés visés** : CliniquePro, éditeur Alliance Consultants

Quoi faire exactement : ajouter, dans la section « édité à Abidjan » (`src/components/home-local.tsx`), la phrase déjà utilisée dans la FAQ : « Le nom CliniquePro ressemble à celui d'autres logiciels. Pour ne pas les confondre, retenez l'éditeur, Alliance Consultants (Abidjan), et l'adresse de ce site. » Non fait dans cette pull request : l'accueil n'a pas été touché (règle du dépôt : ne changer la date d'une page que si son contenu change vraiment, et cette page mérite une relecture de mise en page). À mettre à jour dans `src/lib/dates.ts` avec la modification.

### 4.2 https://cliniquepro-web.allianceconsultants.net/a-propos

- **Constats (vérifiés dans le code)** : l'éditeur était présenté avec son seul nom d'usage, sans raison sociale ni année ; aucune phrase d'identité propre à la page (elle existe dans la FAQ et sur la page d'intention locale).
- **Diagnostic** : la page qui répond à « qui édite CliniquePro » ne portait pas les faits que les moteurs recoupent avec le site de l'éditeur.

#### R2 · Afficher la raison sociale et l'année de création

- **Type** : Priorité moyenne · Ajouter du contenu · effort petit
- **Page** : /a-propos et /mentions-legales

Quoi faire exactement : fait dans cette pull request. « Alliance Consultants (raison sociale : Alliance Computer Consultants) est un éditeur de logiciels basé à Abidjan depuis 2003 », une seule fois par page. Dates de ces deux pages mises à jour au 18 décembre 2026 dans `src/lib/dates.ts` ; la date affichée en bas des mentions légales passe aussi au 18 décembre 2026.

#### R3 · Ajouter la phrase qui distingue CliniquePro de ses homonymes

- **Type** : Priorité moyenne · Ajouter du contenu · effort petit
- **Page** : /a-propos

Quoi faire exactement : fait dans cette pull request. Phrase ajoutée sous le paragraphe de l'éditeur, sans nommer d'autre logiciel.

### 4.3 https://cliniquepro-web.allianceconsultants.net/mentions-legales

- **Constats (vérifiés dans le code)** : l'éditeur n'était nommé que sous son nom d'usage. Voir R2, fait.

## 5. Site entier

- **Données structurées (vérifié)** : le graphe émet `Organization` CliniquePro (`#organization`), un nœud éditeur, `WebSite` et `SoftwareApplication` avec ses offres. Le correctif du 17 décembre (#87, #88) n'est pas défait. Le nœud éditeur avait l'identifiant `/#publisher`, propre au site, sans raison sociale, année ni profils.
- **Plan de site (vérifié)** : une date réelle par page ; non modifié.
- **Indexation** : voir section 2. Les liens depuis allianceconsultants.net et les adresses canoniques sont en place ; ce qui manque est de l'autorité extérieure.

#### R1 · Déclarer l'éditeur comme la même entité qu'Alliance

- **Type** : Priorité haute · Technique · effort petit
- **Page** : site entier (données structurées de toutes les pages)

Quoi faire exactement : fait dans cette pull request. Le nœud éditeur prend l'identifiant `https://allianceconsultants.net#organization` (celui qu'émet le site d'Alliance) et gagne `legalName` et `alternateName` (« Alliance Computer Consultants »), `foundingDate` (2003) et `sameAs` (LinkedIn, Facebook, YouTube, X). Le `sameAs` de CliniquePro lui-même (sa page Facebook) est inchangé. Les valeurs sont dans `legal` (`src/lib/site.ts`) ; un test unitaire les protège (`tests/unit/json-ld-editeur.test.ts`).

#### R4 · Raison sociale et année dans /llms.txt

- **Type** : Priorité basse · Technique · effort petit
- **Page** : /llms.txt

Quoi faire exactement : fait dans cette pull request, sur la ligne « Éditeur ».

#### R6 · Donner un domaine propre au site (décision du propriétaire)

- **Type** : Priorité haute · Technique · effort moyen
- **Page** : site entier

Quoi faire exactement : un sous-domaine se cite mal et ne peut pas servir d'adresse sur une fiche de comparateur. Choisir un nom de domaine, le rattacher au serveur, rediriger l'ancienne adresse (301) et mettre à jour `NEXT_PUBLIC_SITE_URL` et `analytics.domains` (sinon plus aucune visite n'est comptée). Choisir un nom qui se distingue des homonymes.

#### R7 · Relire l'indexation de l'accueil

- **Type** : Priorité haute · Technique · effort petit
- **Page** : https://cliniquepro-web.allianceconsultants.net/

Quoi faire exactement : entre le 19 et le 26 décembre 2026, relire l'état de l'accueil dans Search Console (demande d'indexation faite le 12 décembre). Si elle reste « explorée, non indexée », le levier est R8 à R10, pas le code.

#### R11 · Bing Webmaster Tools, IndexNow, Search Console

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : site entier

Quoi faire exactement : vérifier le site dans Bing Webmaster Tools, activer IndexNow, vérifier dans Search Console que le réglage des fonctions IA est « inclus » et ouvrir le rapport « IA générative ». Non contrôlé par le relevé.

#### R13 · Corriger les fiches tierces et fournir une adresse

- **Type** : Priorité basse · Technique · effort petit
- **Page** : hors site

Quoi faire exactement : sur toute fiche tierce, indiquer 2003 comme année de création et la Côte d'Ivoire comme pays. Si l'éditeur publie une rue, la fournir : elle s'ajoute dans `contact.address.streetAddress` et alimente les données structurées. Ne rien inventer.

## 6. Concurrence et objectifs

- **Homonyme (relevé externe, non recoupé)** : un logiciel canadien de nom proche a des fiches sur Capterra, GetApp et La Fabrique du Net, et occupe les résultats.
- **Concurrent local (relevé externe, non recoupé)** : sur la recherche « logiciel gestion clinique Côte d'Ivoire », Kolonell publie un article par question d'acheteur.
- **CliniquePro (relevé externe, non recoupé)** : aucune fiche sur les comparateurs, aucun avis, aucun article de presse.

#### R8 · Créer les fiches sur les comparateurs

- **Type** : Priorité haute · Nouvelle page · effort important
- **Page** : hors site (Capterra France, Appvizer, La Fabrique du Net, GetApp, GoAfricaOnline)

Quoi faire exactement : décision et travail du propriétaire. Même description courte partout, éditeur « Alliance Consultants (Alliance Computer Consultants) », création 2003, Côte d'Ivoire. Un domaine propre (R6) facilite l'adresse à y mettre.

#### R9 · Demander des avis clients réels

- **Type** : Priorité haute · Nouvelle page · effort moyen
- **Page** : hors site

Quoi faire exactement : demander à cinq à dix clients de laisser un avis réel sur une fiche (Capterra, Google). Aucun avis n'est à écrire ni à inventer.

#### R10 · Presse locale et démonstration en vidéo

- **Type** : Priorité moyenne · Nouvelle page · effort important
- **Page** : hors site

Quoi faire exactement : proposer un sujet à la presse locale et panafricaine, et publier sur la chaîne YouTube d'Alliance une démonstration en français dont le titre reprend la question de l'acheteur.

#### R12 · Une page par question d'acheteur

- **Type** : Priorité moyenne · Nouvelle page · effort important
- **Page** : nouvelle page ou site entier

Quoi faire exactement : chaque page commence par la réponse en deux ou trois phrases, puis détaille. Le dépôt a déjà un guide et des pages d'intention ; continuer sans multiplier les pages rédigées en série (le rapport de recherche relève le risque de sanction du contenu publié en masse).

## 7. Mots-clés proposés

Rien à signaler : aucun nouveau mot-clé proposé par cet audit d'identité. Les mots-clés suivis relèvent de l'autopilote du superviseur.

## 8. Annexes

- Fichiers lus : `src/lib/site.ts`, `src/components/json-ld.tsx`, `src/app/llms.txt/route.ts`, `src/app/a-propos/page.tsx`, `src/app/mentions-legales/page.tsx`, `src/lib/dates.ts`, `src/lib/faq.ts`, `src/lib/intent-pages.ts`, `src/lib/positionnement.ts`, `src/components/hero.tsx`, `home-local.tsx`, `home-solutions.tsx`, `final-cta.tsx`.
- Identité de l'éditeur reprise de allianceconsultants.net (`content/site-settings.json` et mentions légales, état du 18 décembre 2026) : raison sociale Alliance Computer Consultants, création 2003, identifiant `https://allianceconsultants.net#organization`.
- Dernière pull request de données structurées avant celle-ci : #87 et #88 (17 décembre).

## 9. Méthode et limites

- Code lu sur `origin/main` (465dbf9). Lint, contrôle des types et tests unitaires lancés dans un arbre de travail séparé ; `next build` non lancé (l'intégration continue le fait).
- Requêtes directes du 18 décembre : accueil et robots des IA.
- Constats Search Console : relevés par le propriétaire le 12 décembre, non revérifiés ici.
- Relevé externe (comparateurs, avis, presse, homonyme, Kolonell) : recherches web faites depuis les États-Unis, non recoupées ; ce que voit un acheteur à Abidjan peut différer.
- Non vérifié : le rendu en ligne des nouvelles phrases et le graphe émis (aucun serveur lancé), le comportement de Bing, l'effet réel sur les moteurs de réponse. Les données structurées ont peu d'effet mesuré sur les IA : aucun résultat n'est promis.
