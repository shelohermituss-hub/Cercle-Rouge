# Site de présentation Cercle Rouge

Page publique : <https://cerclerouge.tech/> (Hostinger, envoi manuel du zip) et copie sur GitHub Pages
<https://shelohermituss-hub.github.io/Cercle-Rouge/>, gardée pour les liens déjà envoyés par les anciennes APK.
Vite + React + Tailwind v4 + composants [shadcn/ui](https://ui.shadcn.com) (style new-york, `src/components/ui`, config `components.json`).

- Liens de téléchargement : `scripts/releases.mjs` lit les releases GitHub (APK) au build et écrit `src/data/releases.json`.
  Le workflow `pages` relance le build après chaque « Publication APK » et à chaque release publiée.
- Déploiement (`.github/workflows/pages.yml`) : le site est fusionné avec `web/track`. La page de suivi devient
  `suivi.html`, et `/#t=<jeton>` (lien envoyé par les APK déjà distribuées) y renvoie sans quitter le fragment.

```bash
npm ci
node scripts/releases.mjs   # facultatif : rafraîchit la liste des APK
npm run dev                 # http://localhost:5173
npm run build               # dist/
```

Textes : pas de promesse de détection garantie (N1), les secours passent par le composeur (N4), ne remplace pas les secours.

## Animations et vrais écrans

- Animations : [Motion](https://motion.dev) (`motion/react`) et keyframes CSS dans `src/index.css` (courbes `--ease-out-strong`),
  toutes figées si « réduire les animations » est activé.
- Captures réelles de l'app (`src/assets/screens/*.webp`) :
  `cd android && ./gradlew :app:testDebugUnitTest --tests '*VerreScreensTest*'` puis `python3 web/site/scripts/screens.py`.
