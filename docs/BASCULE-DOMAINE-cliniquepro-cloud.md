# Passage du site au domaine `cliniquepro.cloud`

> **Bascule faite le 18 décembre 2026.** Ce document reste comme trace et pour le retour arrière (SEO R6 du rapport du 2026-12-18, branche `seo/domaine-cliniquepro-cloud`). **Ne rejouer aucune commande serveur des étapes 1 et 3** : elles remplaceraient les fichiers en place.

## ✅ Bascule faite le 18 décembre 2026

Constat par requêtes publiques, le 18 décembre 2026 à 21 h 28 UTC :

- la pull request #92 est fusionnée (commit `73faa19`) et déployée : `https://cliniquepro.cloud/` sert cette version ; adresse canonique, plan de site, `robots.txt` et données structurées sont sur `https://cliniquepro.cloud` ;
- l'ancienne adresse renvoie en 301 vers la même page du nouveau domaine, chemin et paramètres conservés, en un seul saut (HTTP comme HTTPS) ;
- les liens du site Alliance, d'ImmoTopia et d'EcoleDigitale pointent sur le nouveau domaine (pull requests fusionnées le même jour).

Sur le serveur (fait à la demande de l'utilisateur, en dehors de ce dépôt ; non relu ici) : la redirection est dans `/etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net`, et le fichier d'origine est sauvegardé sous `/etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net.bak-2026-12-18`. **Cette sauvegarde est le retour arrière : ne pas l'écraser.**

Reste à faire : l'étape 4 (Umami, Search Console et son changement d'adresse, Bing, Google Analytics, réglages du tableau de bord), les fiches tierces et les profils, et **un essai réel du formulaire de démonstration depuis `https://cliniquepro.cloud`** (non fait au 18 décembre).

## Avant la bascule : ne pas fusionner avant l'étape 1 (pour mémoire)

La fusion dans `main` déploie le site. La nouvelle version publie ses adresses canoniques, son plan de site, son `robots.txt` et son `llms.txt` sur `https://cliniquepro.cloud`, et son formulaire de démonstration n'accepte plus que les envois venant de cette adresse. Si le domaine n'affiche pas encore le site, Google recevrait des adresses de référence qui ne répondent pas.

Deux filets existent dans `.github/workflows/deploy.yml` :

- nouveau : l'étape « Vérifier que l'adresse publique arrive sur ce conteneur » arrête le déploiement **avant** tout changement sur le serveur si `https://cliniquepro.cloud` n'arrive pas sur le conteneur du site ;
- déjà en place : le contrôle de santé d'après déploiement interroge l'adresse publique et remet l'image précédente s'il échoue.

Une fusion trop tôt donne donc un déploiement rouge, sans effet sur le site. Ces filets ne dispensent pas de suivre l'ordre.

## État constaté le 18 décembre 2026

| Point | Constat |
| --- | --- |
| DNS de `cliniquepro.cloud` et `www.cliniquepro.cloud` | Adresse `147.93.44.169` (le serveur « alliance »), aucune adresse IPv6, aucun CAA |
| HTTP sur ces deux noms | Réponse vide : nginx n'a pas de bloc pour eux |
| HTTPS sur ces deux noms | Certificat par défaut du serveur (`srv917891.hstgr.cloud`), donc alerte de sécurité |
| `https://cliniquepro-web.allianceconsultants.net` | Sert le site (200), certificat Let's Encrypt valable jusqu'au 12 février 2027 |
| Variables du dépôt GitHub (`NEXT_PUBLIC_SITE_URL`…) | Aucune : ce sont les valeurs par défaut du workflow qui servent |
| Courrier du domaine (`MX`) | Pointe chez Hostinger ; ce chantier n'y touche pas |

Ce tableau date de 17 h 40 UTC : le DNS était en place, il restait le certificat, nginx, puis la fusion.

**Mise à jour du 18 décembre 2026, 18 h 11 UTC : l'étape 1 est faite.** Constat par requêtes publiques (le serveur n'a pas été consulté) :

- certificat Let's Encrypt pour `cliniquepro.cloud` et `www.cliniquepro.cloud`, valable jusqu'au 18 mars 2027 ;
- `https://cliniquepro.cloud/` répond 200 et sert la version en ligne (même `x-commit-sha` et même `robots.txt` que l'ancienne adresse) ;
- `www` et `http` renvoient en 301 vers `https://cliniquepro.cloud/…` en gardant le chemin ;
- l'adresse canonique des pages est encore l'ancienne, comme attendu à ce stade.

Les contrôles de l'étape 1 passent : reprendre à l'étape 2. L'installation a été faite à la demande de l'utilisateur, en dehors de cette pull request. Le fichier du serveur fait foi ; `deploy/nginx/cliniquepro-cloud.conf` reste la proposition d'origine, sans comparaison ligne à ligne.

## Ce que change la pull request

- **Adresse du site** (`SITE_URL`, `src/lib/site.ts`, et sa valeur par défaut dans `deploy.yml`, `docker-compose.yml`, `.env.example`) : `https://cliniquepro.cloud`. Elle alimente l'adresse canonique de chaque page, le plan de site, `robots.txt`, `llms.txt`, Open Graph, les données structurées (`@id` et `url` de l'organisation, du site et du logiciel) et le nom du site affiché dans la FAQ et les mentions légales.
- **Umami** : `analytics.domains` passe à `cliniquepro.cloud` (sinon plus aucune visite n'est comptée).
- **Google Analytics** : la balise n'est autorisée que sur `cliniquepro.cloud` (`src/lib/consent.ts`). Le visiteur revoit le bandeau de consentement une fois : son choix était enregistré pour l'ancienne adresse.
- **Formulaire de démonstration** : l'origine acceptée par `/api/lead` devient `https://cliniquepro.cloud`.
- **Déploiement** : contrôle de santé sur la nouvelle adresse publique, et nouveau contrôle préalable décrit plus haut.
- **nginx proposé** : `deploy/nginx/cliniquepro-cloud.etape1-http.conf`, `deploy/nginx/cliniquepro-cloud.conf`, `deploy/nginx/cliniquepro-ancienne-adresse.conf`.
- Inchangé : l'application (`cliniquepro.allianceconsultants.net/demo-login`), l'identifiant de l'éditeur (`https://allianceconsultants.net#organization`), l'adresse e-mail de contact, les rapports datés de `docs/seo/rapports/`.

## Ordre de bascule

Chaque étape a son contrôle. Ne pas passer à la suivante si le contrôle échoue.

### Étape 1 — Certificat et nginx du nouveau domaine (aucun effet sur l'adresse actuelle) — faite le 18 décembre 2026

**Faite.** Le vhost `/etc/nginx/sites-available/cliniquepro.cloud` est en place et activé, il sert le même conteneur que l'ancienne adresse (`127.0.0.1:3030`), et le certificat est renouvelé par certbot (informations données par la session qui l'a posé, à la demande de l'utilisateur ; non relues ici). Les commandes ci-dessous restent pour mémoire : **ne pas les rejouer**, elles écraseraient le fichier en place. Seul le contrôle en fin d'étape reste utile.

Pour mémoire, avant une réinstallation : le vhost de l'ancienne adresse n'est pas dans ce dépôt. Le relire d'abord et reprendre dans `deploy/nginx/cliniquepro-cloud.conf` toute règle qui lui est propre :

```bash
ssh alliance "sudo cat /etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net"
```

Puis, sur le serveur « alliance » :

```bash
# 1a. Bloc port 80, le temps d'obtenir le certificat
scp deploy/nginx/cliniquepro-cloud.etape1-http.conf alliance:/tmp/
ssh alliance "sudo cp /tmp/cliniquepro-cloud.etape1-http.conf /etc/nginx/sites-available/cliniquepro.cloud \
  && sudo ln -s ../sites-available/cliniquepro.cloud /etc/nginx/sites-enabled/cliniquepro.cloud \
  && sudo nginx -t && sudo systemctl reload nginx"

# 1b. Certificat pour les deux noms
ssh alliance "sudo certbot certonly --webroot -w /var/www/html -d cliniquepro.cloud -d www.cliniquepro.cloud"

# 1c. Configuration complète (remplace le fichier de 1a)
scp deploy/nginx/cliniquepro-cloud.conf alliance:/tmp/
ssh alliance "sudo cp /tmp/cliniquepro-cloud.conf /etc/nginx/sites-available/cliniquepro.cloud \
  && sudo nginx -t && sudo systemctl reload nginx"
```

`nginx -t` doit répondre « successful » avant chaque rechargement (la commande s'arrête sinon).

Contrôle :

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://cliniquepro.cloud/                              # 200
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://www.cliniquepro.cloud/tarifs    # 301 https://cliniquepro.cloud/tarifs
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://cliniquepro.cloud/tarifs         # 301 https://cliniquepro.cloud/tarifs
curl -sI https://cliniquepro.cloud/ | grep -i x-commit-sha                                       # même valeur que sur l'ancienne adresse
```

À ce stade les deux adresses affichent le même site, et l'adresse canonique des pages est encore l'ancienne : c'est normal et sans risque pour Google (le nouveau domaine se présente comme une copie de l'ancien). Le formulaire de démonstration ne fonctionne que sur l'ancienne adresse tant que l'étape 2 n'est pas faite.

### Étape 2 — Fusionner la pull request — faite le 18 décembre 2026 (commit `73faa19`)

Le déploiement part seul. L'étape « Vérifier que l'adresse publique arrive sur ce conteneur » et le « Contrôle de santé » doivent être verts.

Contrôle :

```bash
curl -s https://cliniquepro.cloud/robots.txt | grep -i sitemap                 # Sitemap: https://cliniquepro.cloud/sitemap.xml
curl -s https://cliniquepro.cloud/ | grep -o '<link rel="canonical"[^>]*>'     # href="https://cliniquepro.cloud"
curl -s https://cliniquepro.cloud/sitemap.xml | grep -c 'cliniquepro-web'      # 0
curl -s https://cliniquepro.cloud/llms.txt | grep -c 'cliniquepro-web'         # 0
```

### Étape 3 — Rediriger l'ancienne adresse (juste après l'étape 2) — faite le 18 décembre 2026

**Faite. Ne pas rejouer les commandes ci-dessous** : le fichier en place est déjà la redirection, le recopier comme sauvegarde ferait perdre le vhost d'origine. La sauvegarde à garder est `/etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net.bak-2026-12-18`. Par précaution, la commande de sauvegarde n'écrase plus un fichier existant (`cp -n`).

Entre l'étape 2 et celle-ci, l'ancienne adresse affiche encore le site mais son formulaire de démonstration refuse les envois (origine différente) et les visites n'y sont plus comptées. À faire dans la foulée.

```bash
scp deploy/nginx/cliniquepro-ancienne-adresse.conf alliance:/tmp/
ssh alliance "sudo cp -n /etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net /etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net.bak-\$(date +%F) \
  && sudo cp /tmp/cliniquepro-ancienne-adresse.conf /etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net \
  && sudo nginx -t && sudo systemctl reload nginx"
```

Contrôle :

```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://cliniquepro-web.allianceconsultants.net/          # 301 https://cliniquepro.cloud/
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://cliniquepro-web.allianceconsultants.net/tarifs    # 301 https://cliniquepro.cloud/tarifs
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://cliniquepro-web.allianceconsultants.net/tarifs     # 301 https://cliniquepro.cloud/tarifs
curl -s -o /dev/null -w '%{http_code}\n' https://cliniquepro.allianceconsultants.net/demo-login                    # l'application répond toujours
```

Envoyer ensuite une demande de démonstration de test depuis `https://cliniquepro.cloud` pour confirmer que le formulaire arrive bien.

### Étape 4 — Mesure d'audience et outils des moteurs — à faire

- **Umami** : donner au site « CliniquePro » le domaine `cliniquepro.cloud`. Les visites sont comptées dès l'étape 2 (le filtre est dans le site) ; ce réglage garde Umami et le tableau de bord cohérents.
- **Search Console** : créer la propriété du nouveau domaine, y ajouter le compte de service du tableau de bord, envoyer `https://cliniquepro.cloud/sitemap.xml`, puis déclarer le changement d'adresse depuis l'ancienne propriété (outil « Changement d'adresse » : il faut être propriétaire des deux propriétés avec le même compte Google, et l'ancienne page d'accueil doit déjà rediriger en 301). Garder l'ancienne propriété. Si la validation se fait par balise, renseigner le secret `GOOGLE_SITE_VERIFICATION` du dépôt (il n'existe pas aujourd'hui) ; une validation par enregistrement DNS évite ce secret.
- **Bing Webmaster Tools** : ajouter le nouveau site et envoyer son plan de site (secret `BING_SITE_VERIFICATION` si la validation se fait par balise).
- **Google Analytics** : dans le flux de données du site, remplacer l'adresse par `https://cliniquepro.cloud` (l'identifiant de mesure ne change pas).
- **Tableau de bord (mission-control)**, constats du 18 décembre 2026 dans son code :
  - le domaine du site et sa propriété Search Console y sont enregistrés à part (page `/seo/<site>/parametres`) ; ils ne suivent pas Umami ;
  - **avant** de changer le domaine du site, le tableau de bord doit connaître `cliniquepro.cloud` dans ses profils de blog (`src/lib/seo/superviseur/blog/site-profiles.ts`), sinon le superviseur ne peut plus préparer d'article pour ce site ;
  - **le formulaire de démonstration** : le tableau de bord refuse les demandes (réponse 503) si le domaine enregistré pour la source `site-form-clinique-v1` n'est pas identique au domaine du site. Les deux se changent ensemble (le premier est en base, sans écran). Tant que le domaine du site n'est pas modifié dans le tableau de bord, la réception continue de fonctionner ;
  - journaux des robots : sur le serveur, la table d'hôtes de `/etc/nginx/conf.d/mission-control-seo-robots.conf` ne reconnaît que les anciennes adresses ; y ajouter `cliniquepro.cloud`, sinon les passages de Googlebot sur le nouveau domaine ne sont pas journalisés (signalé le 18 décembre 2026 par la session qui a posé nginx, non relu ici) ;
  - changer la propriété Search Console **efface** l'historique Search Console importé pour ce site, puis le réimporte depuis la nouvelle propriété, qui démarre vide : à faire en connaissance de cause.

### Étape 5 — Liens venant des autres sites

Les pull requests « nouveaux domaines » du site Alliance, d'ImmoTopia et d'EcoleDigitale sont fusionnées et en ligne depuis le 18 décembre 2026. Reste à mettre à jour les fiches tierces et les profils (la page Facebook de CliniquePro en premier).

## Retour arrière

- **Après l'étape 1 seule** : rien à défaire, l'ancienne adresse n'a pas changé. Pour retirer le nouveau domaine : `sudo rm /etc/nginx/sites-enabled/cliniquepro.cloud && sudo nginx -t && sudo systemctl reload nginx`.
- **Après l'étape 2** : annuler la fusion (`git revert` du commit de fusion, par pull request) ; le déploiement remet l'ancienne adresse dans l'image. En urgence, l'image précédente est gardée sur le serveur sous l'étiquette `cliniquepro-site:avant-ci-…` (voir le README).
- **Après l'étape 3** (état actuel) : remettre la sauvegarde `/etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net.bak-2026-12-18` à la place de `/etc/nginx/sites-available/cliniquepro-web.allianceconsultants.net`, puis `sudo nginx -t && sudo systemctl reload nginx`. Pour revenir aussi à l'ancienne adresse canonique, annuler ensuite la fusion comme après l'étape 2.

Une fois le changement d'adresse déclaré dans Search Console, un retour arrière coûte du temps d'indexation : ne le déclarer qu'après quelques jours sans incident.

## Durée des redirections

Garder la redirection de l'ancienne adresse et son certificat au moins un an (certbot renouvelle le certificat seul tant que le bloc port 80 de `cliniquepro-ancienne-adresse.conf` reste en place).
