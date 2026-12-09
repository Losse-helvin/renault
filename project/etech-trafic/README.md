# Renault Trucks E-Tech Trafic — version locale autonome

Duplicata de `project/` (Renault Trucks Master, validé) adapté à la campagne
**Renault Trucks E-Tech Trafic**. Le design, la structure, les styles, les animations et les
scripts sont **identiques** à la version d'origine : seuls les contenus
(textes, visuel de campagne, options du menu « Modèle ») changent.

Contenu source : e-mail de campagne `Renault Trucks E-Tech Trafic.html` fourni par le client.

## Ouverture

- Double-clic sur `index.html` (fonctionne en `file://`), **ou**
- `python3 -m http.server 8000` puis `/etech-trafic/`

## Contenus adaptés

| Élément | Valeur dans cette variante |
|---|---|
| `<title>` | Renault Trucks E-Tech Trafic |
| Accroche hero | Vous pensez E-Tech Trafic&nbsp;? / Pensez Renault Trucks. |
| `alt` du visuel hero | Renault Trucks - Votre prochain E-Tech Trafic ? Pensez Renault Trucks. |
| Section « Entre pros » (3e §) | …choisissez <b>Renault Trucks E-Tech Trafic</b>, électrique et connecté, avec des services vraiment pros. |
| Titre section 3 | Nouveau Renault<br>Trucks E-Tech Trafic |
| Texte section 3 | Le nouveau Renault Trucks E-Tech Trafic correspond-il à votre journée de travail ? Échangez avec un conseiller Renault Trucks sur vos trajets, votre chargement et vos possibilités de recharge. |
| Boutons `.btnrdv` (3) | Échanger avec un conseiller |
| Menu « Modèle » | 1 seule option : `E-TECH TRAFIC / Renault Trucks E-Tech Trafic` |
| Champ caché `canal` | inchangé (`email`) |

Tout le reste — hero, formulaire 2 étapes, message de consentement, section
services, mentions légales, couleurs `#E2001A` / `#262626` / `#f2f2f2`,
typographies, espacements, media queries — est **strictement issu** de la
version Master validée.

## Fichiers

```
etech-trafic/
├── index.html      # + 6 lignes de contenu adapté, rien d'autre
├── styles.css      # styles.css de la version Master + bloc @font-face Barlow
├── script.js       # identique à la version Master (octet pour octet)
└── img/
    ├── images/     # logos, visuels services, bg-rea, 4 visuels de campagne
    ├── icons/      # sprites fancyBox (identiques)
    └── fonts/      # dinpro/, fontawesome/, glyphicons/ (+ barlow/)
```

### Police Barlow

Les e-mails de campagne utilisent **Barlow** (400/500/600/700/800) via
`fonts.googleapis.com`. Pour rester autonome, la police est embarquée en local
dans `img/fonts/barlow/` (`@fontsource/barlow`, licence SIL OFL 1.1, sous-ensembles
`latin` et `latin-ext` = 20 fichiers, 1 Mo environ) et déclarée en tête de
`styles.css`. Le lien Google Fonts est donc supprimé.

> La page n'utilise pas Barlow dans ses règles : le rendu reste donc
> **exactement** celui de la version Master (DIN Pro). Barlow est disponible
> pour tout ajout de contenu issu des e-mails, sans dépendance réseau.

## Visuels

Les 4 visuels de cette variante sont **présents et visibles** : ils ont été
générés localement à partir de la charte Renault Trucks (fond anthracite
`#0d1b2a` → `#000c1c`, filet rouge `#E2001A`, titrage DIN Pro), aux
proportions de la page. Aucun carré gris, aucune erreur 404, aucun décalage.

Les visuels **exacts** de l'e-mail de campagne E-Tech Trafic (photos du
véhicule) n'ont pas pu être téléchargés : `pics.nocibpo.com` est inaccessible
depuis l'environnement de build (SSL refusé). Pour les mettre en place, il
suffit d'écraser ces 4 fichiers, sans toucher au HTML/CSS :

| Fichier | Rôle | Dimensions actuelles | URL source |
|---|---|---|---|
| `img/images/header_etech-trafic.jpg` | fond hero desktop | 1920 × 700 | `https://pics.nocibpo.com/content/20261127100123_1179_124/header.jpg` |
| `img/images/bg_resp_etech-trafic.jpg` | hero mobile | 600 × 548 | `https://pics.nocibpo.com/content/20261127100123_1179_124/header.jpg` |
| `img/images/hero_etech-trafic.jpg` | section « Entre pros » | 1280 × 964 | `https://pics.nocibpo.com/content/20261127100123_1179_124/img1.jpg` |
| `img/images/banner_resp_etech-trafic.jpg` | section 3 | 1120 × 600 | `https://pics.nocibpo.com/content/20261127100123_1179_124/img2.jpg` |

Fichiers déjà définitifs : logos, vignettes services, fond de la section
« Entre pros » (`bg-rea.jpg`), polices et sprites.

## Contrôles effectués sur cette variante

- **Design** : comparaison par chemin DOM avec la version Master → **2 écarts,
  tous deux attendus** (chemins des `background-image` du hero et du bandeau,
  qui pointent désormais vers les visuels de cette campagne *dans le dossier de
  la variante*). Aucun écart de police, couleur, taille, marge ou position.
- **DOM** : 113 nœuds, aucun nœud ajouté ; seules différences = les options du
  menu « Modèle » (§ ci-dessus).
- **CSS** : `styles.css` = version Master **au caractère près**, précédée du
  bloc Barlow et avec le seul chemin `header.jpg` → `header_etech-trafic.jpg`.
- **JS** : `script.js` identique (octet pour octet) → formulaire 2 étapes,
  validations et scroll des CTA re-testés : OK, 0 erreur.
- **Ressources** : 128 références locales testées en HTTP → **128/128**
  (les 4 visuels de campagne étant des fichiers de remplacement présents).

## Points inchangés / signalés

1. `<form action="https://renault.essaiauto.fr/master">` conservé : l'envoi
   final dépend du serveur d'origine, comme dans la version Master.
2. Le champ caché `canal=email` et les mentions légales sont ceux de la
   version Master (identiques dans les deux e-mails).
3. Les liens des boutons `.btnrdv` restent des boutons de remontée au
   formulaire (comportement du site d'origine) et non les liens de tracking de
   l'e-mail (`gkk.nocibpo.com`) : ces URL sont propres à l'envoi e-mail
   (jeton `[UID]`) et atterrissent sur le site en ligne.
