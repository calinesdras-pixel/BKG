# BKG — Bikoughou · Landing page

Site vitrine / e-commerce (HTML, CSS et JavaScript séparés).

## Contenu
- `index.html` : la structure de la page (histoire & vision, valeurs, créations, collection Rosé d’exception, expérience, clientèle & distribution, ambitions, commande)
- `css/style.css` : tous les styles (charte BKG, mise en page, animations)
- `js/main.js` : panier React, icônes Lucide, particules, effets de mouvement
- `assets/hero-loop.mp4` : vidéo d'arrière-plan du hero (boucle fluide, sans son)
- `assets/hero-poster.jpg` : image affichée avant le chargement de la vidéo
- `assets/bkg-logo.png` : étiquette BKG (section histoire)

## Utilisation
Ouvrez `index.html` dans un navigateur, ou déposez le dossier sur un hébergement (Netlify, GitHub Pages, etc.).
Une connexion internet est nécessaire : React 18.3.1, Lucide 0.469.0 et tsParticles 2.12.0 sont chargés depuis un CDN, ainsi que les polices Google Fonts.

## À modifier
- Numéro WhatsApp, prix (indicatif) et quantité maximale : variables `TEL`, `PRICE` et `MAX` au début de `js/main.js`.
- Message de commande : fonction `message()` dans `js/main.js`.
- Couleurs : variables CSS `:root` au début de `css/style.css`.
