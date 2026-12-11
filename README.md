# leymane.me — Portfolio de Souleymane SECK

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · EmailJS
(Garder Vite 5 et Tailwind 3 : ne pas monter de version majeure.)

## Lancer
npm install
npm run dev      # développement
npm run build    # build de production (dist/)

## Modifier le contenu
Tout le texte est dans `src/data/content.js` :
- les valeurs entre [CROCHETS] sont à compléter (dates, poste, école, langues, tarifs du chat ESTM) ;
- photo, CV, captures : dépose les fichiers dans `public/` puis renseigne leur chemin
  (`profile.photo`, `profile.cvUrl`, `image` de chaque projet, `heroTiles`) ;
- liens LinkedIn / WhatsApp : `socials` (un lien à null n'est pas affiché).

## Sections
Navbar · Hero (mosaïque) · À propos (+ « En ce moment ») · Services · Projets (assistant ESTM en vedette)
· Méthode · Stack · Parcours · Devis (EmailJS) · Contact
