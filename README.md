# AFROGENIE

Site vitrine statique pour l'agence AFROGENIE (innovation tech africaine).

## Structure
- `index.html` : page d'accueil (hero carrousel, chiffres animés, services, témoignages, CTA).
- `styles.css` : design global (palette turquoise/bleu-vert, responsive, overlay hero, menu mobile).
- `main.js` : carrousel, compteur animé, gestion menu burger (accessibilité, fermeture extérieure).
- `DATA/` : assets (logo, images carrousel, cartes services).
- `manifest.json` : configuration PWA minimale.
- `robots.txt` : directives crawl basiques (Sitemap à compléter si généré).

## Mise en route locale
1) Cloner ou copier les fichiers.
2) Ouvrir `index.html` dans un navigateur.
   Pour éviter des restrictions CORS sur certains navigateurs, servir via un petit serveur local :
   - Python : `python -m http.server 8000`
   - Node (serve) : `npx serve .`
   - VS Code : extension Live Server.
3) Visiter `http://localhost:8000` (adapter le port selon la commande).

## Fonctionnalités principales
- **Carrousel** : navigation précédente/suivante, autoplay (désactivé si `prefers-reduced-motion`), pause au survol et quand l’onglet est masqué.
- **Compteurs animés** : déclenchés à l’apparition (IntersectionObserver, fallback auto).
- **Menu mobile** : bouton burger accessible (ARIA, Échap, clic extérieur, verrouillage du scroll).
- **Accessibilité** : focus visible, aria-label sur sections et boutons, aria-current sur la page active, textes cachés pour les icônes sociales.
- **Performance/SEO** : preconnect Google Fonts, preload CSS + première image du carrousel, prefetch services/contact, meta OG/Twitter, favicon, theme-color, CSP stricte.

## Personnalisation rapide
- Couleurs/typographie : éditer les variables CSS dans `:root` de `styles.css`.
- Images hero et services : remplacer les fichiers dans `DATA/` et ajuster `alt`/textes dans `index.html`.
- CSP : adapter la directive `Content-Security-Policy` dans le `<head>` si vous ajoutez des ressources externes (CDN, analytics, vidéos…).

## Pistes d’amélioration
- **Images** : fournir des variantes WebP/AVIF + `srcset/sizes` pour le carrousel et les cartes (réduire fortement le poids).
- **Sitemap** : générer `sitemap.xml` et pointer dessus dans `robots.txt`.
- **Analytics légers** : Plausible/Matomo avec respect du RGPD.
- **Minification** : version build minifiée de `styles.css` et `main.js` pour production.

## Licence
Projet interne AFROGENIE. Usage restreint sauf accord explicite.

