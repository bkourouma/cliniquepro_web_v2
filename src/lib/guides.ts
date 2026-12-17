// Guides éditoriaux (/guides). Même discipline que les pages d'intention : aucun concurrent nommé, aucun chiffre ni délai
// qui ne soit dans les sources du site, aucune étude de cas inventée, aucun conseil médical (il s'agit de gestion d'établissement).
// Auteur : « L'équipe CliniquePro — Alliance Consultants » (décision de l'éditeur du 13 octobre 2026).

import { fcfa } from "./format";
import { NOT_COVERED } from "./positionnement";
import { packs } from "./pricing";
import type { Section } from "./page-content";

export const GUIDE_AUTHOR = "L'équipe CliniquePro — Alliance Consultants";

export type Guide = {
  slug: string;
  /** Partie variable du titre (le gabarit ajoute « | CliniquePro ») */
  title: string;
  /** Titre complet affiché en H1 et dans le champ « headline » de l'Article */
  h1: string;
  description: string;
  /** Date de première publication (ISO) ; la date de modification vient de src/lib/dates.ts */
  published: string;
  lead: string;
  sections: Section[];
};

const [operationnel, financier] = packs;
const prix = (n: number) => `${fcfa(n)} HT par mois`;

export const guides: Guide[] = [
  {
    slug: "logiciel-clinique-saas-ou-sur-mesure",
    title: "Logiciel de clinique : SaaS ou sur mesure ?",
    h1: "Logiciel de clinique : SaaS ou développement sur mesure ?",
    description: "Prêt à l'emploi (SaaS) ou développement sur mesure : les critères pour choisir un logiciel de clinique, et la place de CliniquePro.",
    published: "2026-10-16",
    lead: "Une clinique, un centre de santé ou un cabinet qui s'informatise a deux grandes voies : un logiciel déjà développé, que l'on loue par abonnement, ou un logiciel conçu sur mesure. Ce guide donne les critères pour décider, sans conseil médical : il s'agit de gestion d'établissement.",
    sections: [
      {
        h2: "Les deux options en bref",
        paragraphs: [
          "Un logiciel prêt à l'emploi (on dit aussi SaaS, pour logiciel en tant que service) est déjà développé et testé. Il s'utilise depuis un navigateur, sans installation, contre un abonnement mensuel. L'éditeur le maintient et le fait évoluer pour l'ensemble de ses clients.",
          "Un développement sur mesure est conçu pour une seule structure, à partir d'un cahier des charges. Il se pilote comme un projet : cadrage, devis, développement, recette, puis maintenance. Il peut coller exactement à votre organisation, mais il demande du temps de votre part et un budget de départ.",
        ],
      },
      {
        h2: "Six critères pour choisir",
        paragraphs: ["Quelle que soit l'option, comparez-la sur les mêmes points."],
        bullets: [
          "Le périmètre : le logiciel couvre-t-il le parcours complet (accueil, dossier, consultation, assurance, caisse, comptabilité) ou seulement une partie ?",
          "La mise en route : qui forme l'équipe, qui reprend les données existantes, et combien de temps votre équipe doit-elle y consacrer ?",
          "La maintenance et les évolutions : qui corrige les anomalies, qui fait évoluer l'outil, et à quel prix ?",
          "Les données : où sont-elles hébergées, qui les sauvegarde, et pouvez-vous les récupérer si vous changez d'outil ?",
          "Le coût : le prix est-il publié, mensuel et prévisible, ou dépend-il d'un devis et d'un projet ?",
          "L'engagement : que se passe-t-il si l'outil ne vous convient pas au bout de quelques semaines ?",
        ],
      },
      {
        h2: "Ce que comprend un logiciel prêt à l'emploi",
        paragraphs: [
          "Un logiciel prêt à l'emploi vous donne tout de suite un outil complet : vous le voyez fonctionner avant de vous abonner, vous partez d'une base éprouvée et vous bénéficiez des améliorations de l'éditeur. En contrepartie, vous adaptez votre organisation à l'outil dans une certaine mesure, et le logiciel vaut ce que valent ses réglages : une bonne solution doit se paramétrer, par exemple par spécialité, plutôt que d'imposer un seul modèle.",
        ],
      },
      {
        h2: "Comparer les coûts sans les mélanger",
        paragraphs: [
          "Un abonnement et un projet ne se comparent pas sur le premier mois, mais sur la durée. Un logiciel prêt à l'emploi a un coût récurrent et prévisible, qui comprend la maintenance et les évolutions. Un développement sur mesure a un coût de conception au départ, auquel s'ajoutent la maintenance et chaque évolution demandée ensuite. Posez la question dans les deux cas : que comprend le prix, et que faudra-t-il payer en plus ?",
        ],
      },
      {
        h2: "Quand le sur mesure se justifie",
        paragraphs: ["Le développement sur mesure est pertinent dans certains cas précis :"],
        bullets: [
          "votre processus est très particulier et aucun logiciel existant ne le couvre, même avec du paramétrage ;",
          "vous devez relier le logiciel à des systèmes que vous possédez déjà ;",
          "vous souhaitez être propriétaire du code et pouvez financer un projet puis sa maintenance ;",
          "vous disposez d'une personne pour piloter le projet de bout en bout.",
        ],
      },
      {
        h2: "La checklist à utiliser avec n'importe quel éditeur",
        bullets: [
          "Puis-je voir le logiciel fonctionner sur mes cas d'usage avant de m'engager ?",
          "Les prix sont-ils publics, hors taxes ou toutes taxes comprises, et par mois ?",
          "La formation de mon équipe et la reprise de mes données sont-elles incluses ?",
          "Y a-t-il un engagement de durée ?",
          "Comment joindre le support, et par quel canal ?",
          "Qui sauvegarde mes données, et à quelle fréquence ?",
          "Puis-je choisir l'hébergement, dans le cloud ou sur un serveur local ?",
          "Que ne couvre pas le logiciel ?",
        ],
      },
      {
        h2: "Comment tester avant de décider",
        paragraphs: [
          "Quelle que soit l'option, demandez à voir le logiciel sur votre quotidien plutôt que sur un scénario idéal. Préparez trois situations de votre journée : l'accueil d'un patient assuré, une consultation avec une prescription, un encaissement suivi de la fermeture de caisse. Si l'éditeur sait les dérouler devant vous, vous saurez vite si le périmètre convient.",
        ],
      },
      {
        h2: "Où se situe CliniquePro",
        paragraphs: [
          `CliniquePro est un logiciel prêt à l'emploi pour les cliniques privées, les centres de santé privés et les cabinets médicaux, toutes spécialités. Il est édité à Abidjan par Alliance Consultants. Voici ce qu'il apporte sur les critères ci-dessus.`,
        ],
        bullets: [
          `Un prix public : ${operationnel.name} à ${prix(operationnel.monthly)}, ${financier.name} à ${prix(financier.monthly)}, hors taxes, sans devis préalable.`,
          "Une mise en route accompagnée : la formation de l'équipe, l'import des données existantes et le support par WhatsApp sont inclus.",
          "Un abonnement sans engagement, avec le premier mois offert.",
          "Un hébergement au choix, dans le cloud ou sur un serveur local installé dans la clinique, avec une sauvegarde quotidienne assurée par Alliance Consultants.",
          "Un paramétrage par spécialité : les modèles de consultation s'adaptent à toutes les spécialités.",
        ],
      },
      {
        h2: "Les limites à connaître",
        paragraphs: [
          `CliniquePro ne couvre pas ${NOT_COVERED[0]}, ${NOT_COVERED[1]} ni ${NOT_COVERED[2]} : il couvre le parcours de la consultation à la comptabilité. Si votre besoin dépasse ce périmètre, ou s'il repose sur un processus que l'application ne sait pas paramétrer, la démonstration de 30 minutes permet de le vérifier honnêtement avant tout engagement.`,
        ],
      },
      {
        h2: "Pour aller plus loin",
        paragraphs: [
          "Pour voir comment ces critères se traduisent dans le produit, consultez le [logiciel de gestion de clinique en Côte d'Ivoire](/logiciel-gestion-clinique-cote-ivoire), le [logiciel de cabinet médical](/logiciel-cabinet-medical) et la page des [tarifs](/tarifs). Les questions fréquentes sont dans la [FAQ](/faq).",
        ],
      },
    ],
  },
  {
    slug: "guide-logiciel-de-gestion-de-cabinet-medical",
    title: "Optimiser son logiciel de cabinet médical",
    h1: "Guide pratique : comment optimiser votre logiciel de gestion de cabinet médical",
    description: "Une méthode en 4 étapes pour tirer le meilleur de votre logiciel de gestion de cabinet médical : audit, choix, mise en place, suivi.",
    published: "2026-12-16",
    lead: "Un logiciel de gestion de cabinet médical ne produit des effets que s'il est bien choisi, bien installé et bien utilisé. Ce guide propose une méthode en quatre étapes pour les médecins, les directeurs de cliniques privées, les gestionnaires de centres médicaux et les comptables de santé. Il traite de gestion d'établissement, sans conseil médical.",
    sections: [
      {
        h2: "Pourquoi le sujet compte aujourd'hui",
        paragraphs: [
          "Dans un cabinet ou une clinique privée, une grande partie du temps part dans l'administratif : agenda, accueil, dossiers, facturation, suivi des assurances, caisse, comptabilité. Chaque information ressaisie ou recherchée sur papier est du temps qui n'est pas consacré aux patients.",
          "Un logiciel de gestion de cabinet médical réunit ces tâches dans un même outil. Mais l'outil seul ne suffit pas : ce sont la méthode de choix et la manière de l'adopter qui font la différence, en Côte d'Ivoire comme ailleurs en Afrique.",
        ],
      },
      {
        h2: "1. Les défis majeurs rencontrés sur le terrain",
        paragraphs: ["Les mêmes freins reviennent d'un établissement à l'autre :"],
        bullets: [
          "des outils dispersés (cahier, tableur, messagerie) qui ne se parlent pas, avec des informations saisies plusieurs fois ;",
          "une facturation et un suivi des assurances difficiles à rapprocher de la caisse et de la comptabilité ;",
          "un logiciel choisi sur sa seule vitrine, sans l'avoir essayé sur ses propres situations de travail ;",
          "une équipe peu formée, qui retourne vite au papier pour les cas qu'elle ne maîtrise pas ;",
          "aucun indicateur de départ, donc aucun moyen de savoir si l'outil améliore réellement l'organisation.",
        ],
      },
      {
        h2: "2. La méthode en 4 étapes clés",
        paragraphs: ["Suivez ces quatre étapes dans l'ordre : chacune prépare la suivante."],
      },
      {
        h2: "Étape 1 : auditer l'existant et les besoins",
        paragraphs: [
          "Décrivez le parcours d'un patient de l'accueil à l'encaissement, puis repérez les points où l'on ressaisit, où l'on cherche une information ou où l'on attend. Notez qui fait quoi : médecin, réception, caisse, comptabilité.",
          "Concluez par une liste courte de priorités, classées par impact sur votre quotidien. Elle servira de grille pour comparer les solutions.",
        ],
      },
      {
        h2: "Étape 2 : choisir la solution adaptée",
        paragraphs: [
          "Comparez les solutions sur les mêmes critères : périmètre fonctionnel, prix publié, mise en route, hébergement, sauvegarde des données, limites annoncées. Demandez une démonstration sur vos propres situations : l'accueil d'un patient assuré, une consultation, un encaissement suivi de la fermeture de caisse.",
          "Pour trancher entre un logiciel prêt à l'emploi et un développement sur mesure, lisez le guide [Logiciel de clinique : SaaS ou sur mesure ?](/guides/logiciel-clinique-saas-ou-sur-mesure).",
        ],
      },
      {
        h2: "Étape 3 : mettre en place et former les équipes",
        paragraphs: [
          "Reprenez vos données existantes, paramétrez l'outil pour votre spécialité et désignez une personne référente dans l'équipe. Formez chaque métier à ce qui le concerne : la réception à l'agenda et à l'accueil, les médecins à la consultation, la caisse à l'encaissement.",
          "Avancez par étapes : démarrez par les usages les plus fréquents, puis élargissez quand l'équipe est à l'aise.",
        ],
      },
      {
        h2: "Étape 4 : mesurer et optimiser en continu",
        paragraphs: [
          "Reprenez les points douloureux relevés à l'étape 1 et vérifiez s'ils ont disparu : ressaisies, recherches de dossiers, rapprochement des encaissements. Organisez un point régulier avec l'équipe pour recueillir les difficultés et ajuster les réglages.",
          "Comparez ce que l'outil vous coûte à ce qu'il vous fait gagner en temps et en clarté, avec vos propres constats plutôt que des moyennes extérieures.",
        ],
      },
      {
        h2: "3. Les avantages compétitifs à long terme",
        paragraphs: [
          "Un logiciel bien maîtrisé rend l'organisation plus lisible : chacun retrouve l'information au même endroit, la facturation et la caisse restent cohérentes avec la comptabilité, et la direction dispose de tableaux de bord pour décider.",
          "Pour le patient, l'accueil est plus fluide ; pour l'équipe, les tâches répétitives diminuent. Avec le temps, cette régularité devient un atout face aux structures qui fonctionnent encore avec des outils dispersés.",
        ],
      },
      {
        h2: "Ce que CliniquePro apporte à la démarche",
        paragraphs: [
          "CliniquePro est un logiciel prêt à l'emploi, édité à Abidjan par Alliance Consultants, pour les cliniques privées, les centres de santé privés et les cabinets médicaux. Pour le détail du produit côté cabinet, consultez la page [logiciel de cabinet médical](/logiciel-cabinet-medical) ; les prix sont publiés sur la page des [tarifs](/tarifs).",
          `CliniquePro ne couvre pas ${NOT_COVERED[0]}, ${NOT_COVERED[1]} ni ${NOT_COVERED[2]} : il couvre le parcours de la consultation à la comptabilité.`,
        ],
      },
      {
        h2: "Conclusion : passer à l'action",
        paragraphs: [
          "Commencez par un diagnostic de vos processus actuels, identifiez deux ou trois priorités, puis testez une solution sur vos cas réels. Pour voir comment CliniquePro répond à votre organisation, demandez une démonstration ou [contactez l'équipe](/contact). Les réponses aux questions courantes sont dans la [FAQ](/faq).",
        ],
      },
    ],
  },
  {
    slug: "actu-sante-numerique-des-professionnels-decideurs-publics-d-",
    title: "Santé numérique : l'actualité d'Antalya",
    h1: "Actualité : Santé numérique, des professionnels et décideurs d'Asie, d'Europe et d'Afrique partagent leurs expériences",
    description: "Santé numérique : des professionnels et décideurs partagent leurs expériences à Antalya. Ce que cela change pour votre établissement en Côte d'Ivoire.",
    published: "2026-12-17",
    lead: "Selon Fraternité Matin, des professionnels et des décideurs publics d'Asie, d'Europe et d'Afrique ont partagé leurs expériences sur les solutions innovantes en santé numérique, à Antalya. Cet article rappelle ce fait, puis en tire des pistes de réflexion pour les médecins, les directeurs de cliniques privées, les gestionnaires de centres médicaux et les comptables de santé. Il traite de gestion d'établissement, sans conseil médical.",
    sections: [
      {
        h2: "1. Ce qui vient de se passer",
        paragraphs: [
          "Fraternité Matin rapporte que des professionnels et des décideurs publics d'Asie, d'Europe et d'Afrique se sont retrouvés à Antalya pour partager leurs expériences sur les solutions innovantes en matière de santé numérique. Le titre de l'article est : « Santé numérique : des professionnels, décideurs publics d'Asie, d'Europe et d'Afrique… partagent leurs expériences sur les solutions innovantes à Antalya ».",
          "Nous nous en tenons à ce que le titre de cet article de presse indique. Nous ne détaillons ni les participants, ni les programmes présentés, ni d'éventuels engagements : pour le contenu complet, reportez-vous à l'article de [Fraternité Matin](https://www.fratmat.info/article/2646141/societe/sante-numerique-des-professionnels-decideurs-publics-dasie-deurope-et-dafriquepartagent-leurs-experiences-sur-les-solutions-innovantes-a-antalya).",
        ],
      },
      {
        h2: "2. Décryptage : ce que cela peut changer pour votre activité",
        paragraphs: [
          "Un tel rendez-vous confirme que la santé numérique est un sujet de partage entre pays et entre continents, y compris l'Afrique. Pour une structure privée en Côte d'Ivoire, il n'impose pas de nouvelle obligation : il rappelle surtout que l'organisation numérique d'un établissement devient un sujet de direction à part entière.",
        ],
      },
      {
        h2: "Enjeux opérationnels",
        paragraphs: ["Pour un cabinet, une clinique ou un centre médical privé, la question concrète est celle de l'organisation quotidienne :"],
        bullets: [
          "un parcours patient lisible, de l'accueil à l'encaissement, sans ressaisie ;",
          "des informations retrouvées au même endroit par la réception, les médecins et la caisse ;",
          "une équipe formée aux outils choisis, pour qu'ils soient réellement utilisés.",
        ],
      },
      {
        h2: "Enjeux financiers et de pilotage",
        paragraphs: [
          "Pour les directeurs et les comptables de santé, le numérique pose la question de la cohérence entre facturation, suivi des assurances, caisse et comptabilité. Un outil qui relie ces étapes facilite le rapprochement et donne à la direction une vision claire de l'activité.",
          "Côté réglementaire, restez attentif aux textes applicables à la protection des données de vos patients. Nous ne présentons pas d'obligation nouvelle liée à cette actualité : en cas de doute, rapprochez-vous de vos conseils juridiques.",
        ],
      },
      {
        h2: "Opportunités et risques à anticiper",
        paragraphs: [
          "L'opportunité est de profiter de cette attention portée à la santé numérique pour faire le point sur vos propres outils. Le risque est inverse : choisir un logiciel par effet de mode, sans l'essayer sur vos situations de travail, ou le déployer sans former l'équipe.",
        ],
      },
      {
        h2: "3. Nos conseils : trois actions prioritaires",
        paragraphs: ["Trois actions simples pour avancer sans vous disperser :"],
        bullets: [
          "Cartographier votre parcours actuel : notez où l'on ressaisit, où l'on cherche une information, où l'on attend. C'est la base de toute décision.",
          "Tester avant de choisir : demandez une démonstration sur vos propres situations (accueil d'un patient assuré, consultation, encaissement, fermeture de caisse).",
          "Former et désigner un référent : chaque métier doit savoir utiliser ce qui le concerne, avec une personne de l'équipe pour relayer les questions.",
        ],
      },
      {
        h2: "4. Conclusion et accompagnement",
        paragraphs: [
          "CliniquePro est un logiciel prêt à l'emploi, édité à Abidjan par Alliance Consultants, pour les cliniques privées, les centres de santé privés et les cabinets médicaux. Il couvre le parcours de la consultation à la comptabilité ; le détail se trouve sur la page [logiciel de cabinet médical](/logiciel-cabinet-medical), et les prix sont publiés sur la page des [tarifs](/tarifs).",
          `CliniquePro ne couvre pas ${NOT_COVERED[0]}, ${NOT_COVERED[1]} ni ${NOT_COVERED[2]}. Pour voir comment il répond à votre organisation, demandez une démonstration ou [contactez l'équipe](/contact). Pour choisir entre un logiciel prêt à l'emploi et un développement sur mesure, lisez le guide [Logiciel de clinique : SaaS ou sur mesure ?](/guides/logiciel-clinique-saas-ou-sur-mesure).`,
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
export const guidePath = (slug: string) => `/guides/${slug}`;
