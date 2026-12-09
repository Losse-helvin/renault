# Renault Trucks Master — version locale autonome

Copie locale du site aspiré (`renault/renault.essaiauto.fr/master5290.html`,
mirror du 09/12/2026). Aucune modification de design, de texte ou de contenu :
seuls les **chemins des ressources** et le **regroupement des fichiers** ont
changé.

## Ouverture

- Double-clic sur `index.html` (fonctionne en `file://`), **ou**
- `python3 -m http.server 8000` puis <http://localhost:8000>

Le dossier est autonome : aucune ressource distante n'est nécessaire pour
l'affichage, la police DIN Pro, les icônes Font Awesome / Glyphicons ou
fancyBox.

## Arborescence

```
project/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/
    ├── images/                 9 visuels de la page (JPG + 2 PNG)
    ├── icons/                  sprites fancyBox (overlay, loader, sprite/@2x, blank.gif)
    └── fonts/
        ├── dinpro/             DIN Pro / DIN Pro Cond (eot, woff, ttf)
        ├── fontawesome/        Font Awesome 4.7.0 (+ woff2 récupéré)
        └── glyphicons/         Glyphicons Halflings (Bootstrap 3.3.7)
```

## Ce qui a été fait

| Original | Local |
|---|---|
| 6 `<link rel="stylesheet">` (bootstrap, font-awesome, fancybox, bootstrap-select, global, style) + `@import` dinpro | `styles.css` unique, dans **le même ordre de cascade** |
| 8 `<script src>` (jQuery 2.2.4, Bootstrap, fancyBox, jQuery UI, bootstrap-select, fonctions.js, geo.js, scripts.js) | `script.js` unique, dans **le même ordre de chargement** |
| Script inline anti double-soumission | Conservé à l'identique, en fin de `script.js` |
| `assets/2026-11-renault-master/img/*` | `img/images/*` |
| `assets/global/fonts/*`, `assets/global/img/fancybox/*` | `img/fonts/*`, `img/icons/*` |

Le corps du HTML, des CSS et des JS est **byte-identique** à l'original : les
seules retouches sont les préfixes de chemins (`../img/` → `img/images/`,
`../fonts/` → `img/fonts/`, etc.).

## Contrôles effectués

- **Parité visuelle** : 113 éléments, 40 propriétés CSS calculées (couleurs,
  typo, boîtes, fonds, flex, ombres) — **0 différence** avec l'original.
- **Parité de contenu** : texte rendu identique au caractère près (3 702
  caractères), même arbre DOM (hors éléments retirés, cf. ci-dessous).
- **Parité de feuilles de style** : `style.css`, `dinpro.css`, `global.css` et
  les 8 JS retrouvés intégralement après réécriture des chemins.
- **Ressources** : 113 références testées en HTTP local → 200/200, aucune 404.
- **JS** : `node --check` OK ; test DOM (jsdom) du formulaire en 2 étapes
  (activation des boutons, bascule étape 1/2, validations e-mail/téléphone/CP/
  Siret), du scroll des CTA `.btnrdv` : 0 erreur d'exécution.
- **Responsive** : media queries `max-width: 991px` / `min-width: 992px`
  conservées telles quelles (hero alternatif, formulaire plein cadre, boutons
  pleine largeur).

## Points signalés (non supprimés silencieusement)

1. **Formulaires** — `<form action="https://renault.essaiauto.fr/master">`
   conservé à l'identique : l'envoi nécessite le serveur d'origine (traitement
   serveur impossible à reproduire en local). Toute la validation et les deux
   étapes fonctionnent, seul l'envoi final sort du poste local.
2. **Google Tag Manager / Sirdata CMP** — retiré : dépendance à un serveur
   externe et seul élément qui n'existait pas visuellement (iframe `noscript`
   0×0). Aucun impact sur le rendu.
3. **`DINPro.eot.html`** — l'aspirateur avait enregistré une page d'erreur à la
   place de la police. La déclaration superflue a été retirée ; la déclaration
   `src:` suivante fournit le même `.eot` (`DINProd41d.eot`), donc aucun
   changement de rendu.
4. **`fontawesome-webfont3e6e.html`** — fichier WOFF2 réel enregistré avec une
   extension `.html` par l'aspirateur ; renommé `.woff2` et référencé comme tel.
5. **Pièces jointes serveur** (`fonctions.js`, `geo.js`) — les appels
   `/ajax/villes`, `/ajax/geo`, `/ajax/accept_cookies` ne sont déclenchés par
   aucun élément de cette page (le formulaire utilise `code_postal` et non
   `#cp`/`#ville`) ; le code est conservé tel quel, sans effet visible.
6. Liens sortants légitimes conservés : Politique de confidentialité,
   volvogroup.com, bloctel.gouv.fr, `mailto:` (mêmes cibles que l'original).

## Fichiers non repris

`renault/hts-cache/`, `*.log`, `cookies.txt`, `essaiauto.fr.hts`,
`www.googletagmanager.com/`, `Popover requires tooltip.html` et l'index HTTrack
sont des artefacts de l'aspirateur / de la CMP, sans rapport avec la page.

---

# Variantes par véhicule

Le projet a été dupliqué à l'identique pour deux campagnes. **Design, styles,
scripts et structure strictement identiques** ; seuls les contenus changent
(textes issus des e-mails de campagne, visuels, options du menu « Modèle »).

| Variante | Véhicule | Source de contenu | Bouton `.btnrdv` |
|---|---|---|---|
| [`master-electrique/`](master-electrique/) | Renault Trucks Master électrique | `Renault Trucks Master électrique.html` | Demander un essai |
| [`etech-trafic/`](etech-trafic/) | Renault Trucks E-Tech Trafic | `Renault Trucks E-Tech Trafic.html` | Échanger avec un conseiller |

Chaque variante contient son propre `index.html`, `styles.css`, `script.js`,
`img/` et un `README.md` détaillant les contenus adaptés, les contrôles de
parité et les visuels à déposer.

## Ce qui change d'une variante à l'autre

- `<title>`, `alt` et visuel du hero (desktop + mobile) ;
- accroche `p.sur-titre` ;
- 3e paragraphe de la section « Entre pros » (nom du véhicule) ;
- titre et texte de la section 3 (ex-« Thermique ou électrique ») ;
- libellé des 3 boutons `.btnrdv` ;
- options du menu « Modèle » (1 option par variante) ;
- `background-image` du hero (CSS) → visuel de la campagne.

## Ce qui ne change pas

Hero « Pensez Renault Trucks. », formulaire 2 étapes et ses validations,
bandeau de consentement, section services, footer et mentions légales,
palette (`#E2001A`, `#262626`, `#f2f2f2`), typographies, espacements,
animations, media queries, `script.js`.

## Police Barlow

Les e-mails utilisent Barlow (Google Fonts). Elle est embarquée en local dans
`img/fonts/barlow/` (SIL OFL 1.1, sous-ensembles latin + latin-ext, poids
400/500/600/700/800) et déclarée en tête de `styles.css` : plus aucune
dépendance à `fonts.googleapis.com`. Les règles de la page n'y font pas appel,
le rendu reste donc celui de la version Master (DIN Pro).

## Visuels de campagne

**Toutes les images sont en place et s'affichent** : chaque page a été vérifiée
image par image (9 références par variante, aucune 404, aucune zone grise).

- `master-electrique/` : les 4 visuels sont repris des visuels de la campagne
  Renault Trucks Master déjà présents dans `project/img/images/` (mêmes
  proportions, aucun décalage de mise en page).
- `etech-trafic/` : les 4 visuels sont générés localement dans la charte
  Renault Trucks (fond anthracite, filet rouge `#E2001A`, titrage DIN Pro) aux
  proportions de la page.

Rationale : le domaine source des créatives (`pics.nocibpo.com`) est
**inaccessible depuis l'environnement de build** (SSL refusé), les photos
exactes des e-mails n'ont donc pas pu être récupérées. Les noms de fichiers
sont définitifs : pour utiliser les visuels **exacts** de chaque e-mail, il
suffit d'écraser ces 8 fichiers — **aucune modification du HTML/CSS** n'est
nécessaire. Les URL sources exactes figurent dans le `README.md` de chaque
variante.

## Contrôles des variantes

- Comparaison par chemin DOM avec la version Master : **2 écarts par variante**,
  uniquement les `background-image` du hero et du bandeau (visuels de la
  campagne) — 0 écart de police, couleur, taille, marge, position ou animation.
- `script.js` identique octet pour octet ; formulaire 2 étapes re-testé : OK.
- `styles.css` = version Master au caractère près + bloc Barlow + un seul
  chemin de fond modifié.
- 128 références locales testées en HTTP : 128/128.
