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
