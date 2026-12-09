# Renault Trucks Master électrique — version locale autonome

Duplicata de `project/` (Renault Trucks Master, validé) adapté à la campagne
**Renault Trucks Master électrique**. Le design, la structure, les styles, les animations et les
scripts sont **identiques** à la version d'origine : seuls les contenus
(textes, visuel de campagne, options du menu « Modèle ») changent.

Contenu source : e-mail de campagne `Renault Trucks Master électrique.html` fourni par le client.

## Ouverture

- Double-clic sur `index.html` (fonctionne en `file://`), **ou**
- `python3 -m http.server 8000` puis `/master-electrique/`

## Contenus adaptés

| Élément | Valeur dans cette variante |
|---|---|
| `<title>` | Renault Trucks Master électrique |
| Accroche hero | Vous pensez Master électrique&nbsp;? / Pensez Renault Trucks. |
| `alt` du visuel hero | Renault Trucks - Vous pensez Master électrique ? Pensez Renault Trucks. |
| Section « Entre pros » (3e §) | …choisissez <b>Renault Trucks Master</b>, en thermique ou en électrique, avec des services vraiment pros. |
| Titre section 3 | Thermique<br>ou électrique |
| Texte section 3 | Quelle version correspond à votre journée de travail ? Parlez-nous de vos trajets et de votre chargement pour obtenir un devis adapté à votre activité. |
| Boutons `.btnrdv` (3) | Demander un essai |
| Menu « Modèle » | 1 seule option : `MASTER ELECTRIQUE / Renault Trucks Master électrique` |
| Champ caché `canal` | inchangé (`email`) |

Tout le reste — hero, formulaire 2 étapes, message de consentement, section
services, mentions légales, couleurs `#E2001A` / `#262626` / `#f2f2f2`,
typographies, espacements, media queries — est **strictement issu** de la
version Master validée.

## Fichiers

```
master-electrique/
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

## ⚠️ Visuels à déposer (obligatoire)

Les seuls éléments qui n'ont pas pu être récupérés ici sont les **4 visuels de
campagne** de ce véhicule. Ils étaient servis par `pics.nocibpo.com`, un domaine
que cet environnement n'a pas le droit de contacter (connexion SSL refusée).

En attendant leur dépôt, chaque fichier est **présent** à son nom définitif mais
contient une image neutre (dégradé gris clair ou anthracite, mêmes dimensions
que l'original déclaré dans l'e-mail). La page se charge donc sans erreur 404 et
sans décalage de mise en page ; il suffit d'**écraser ces 4 fichiers** par les
originaux, sans toucher au HTML/CSS.

| Fichier à remplacer | Dimensions | Source d'origine exacte |
|---|---|---|
| `img/images/header_master-electrique.jpg` | 600 × 548 (desktop : recadrée en `cover`) | `https://pics.nocibpo.com/content/20261127101400_1441_124/header.jpg` |
| `img/images/bg_resp_master-electrique.jpg` | 600 × 548 | `https://pics.nocibpo.com/content/20261127101400_1441_124/header.jpg` |
| `img/images/hero_master-electrique.jpg` | 514 × 412 | `https://pics.nocibpo.com/content/20261127101400_1441_124/img1.jpg` |
| `img/images/banner_resp_master-electrique.jpg` | 514 × 412 | `https://pics.nocibpo.com/content/20261127101400_1441_124/img2.jpg` |

Pour le fond desktop (`.hero`), le CSS pointe déjà sur
`img/images/header_master-electrique.jpg` : une version large (1920 px de large
recommandé) est préférable pour ce seul fichier.

Fichiers **déjà définitifs** (repris de la version Master) : logos, vignettes
services, fond de la section « Entre pros » (`bg-rea.jpg`), polices et sprites.


## Contrôles effectués sur cette variante

- **Design** : comparaison par chemin DOM avec la version Master → **2 écarts,
  tous deux attendus** (chemins des `background-image` du hero et du bandeau,
  qui pointent désormais vers les visuels de cette campagne *dans le dossier de
  la variante*). Aucun écart de police, couleur, taille, marge ou position.
- **DOM** : 113 nœuds, aucun nœud ajouté ; seules différences = les options du
  menu « Modèle » (§ ci-dessus).
- **CSS** : `styles.css` = version Master **au caractère près**, précédée du
  bloc Barlow et avec le seul chemin `header.jpg` → `header_master-electrique.jpg`.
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
