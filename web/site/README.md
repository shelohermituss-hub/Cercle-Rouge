# Site de présentation Cercle Rouge

Page publique servie par GitHub Pages : <https://shelohermituss-hub.github.io/Cercle-Rouge/>.
Vite + React + Tailwind v4 (tokens shadcn dans `src/index.css`, config `components.json`) + primitives Radix.
Style « console » : fond sarcelle sombre, accent vert signal, rouge réservé au danger ; polices Geist, Geist Mono et Pixelify Sans.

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

## Animations

- [Motion](https://motion.dev) (`motion/react`), canvas (`dither.tsx`) et keyframes CSS dans `src/index.css`
  (courbes `--ease-out-strong`), toutes figées si « réduire les animations » est activé.
- Structure : écran de démarrage (`boot.tsx`), onglets de sections, colonne `Console.log` et navigation flottante
  (`chrome.tsx`), énoncés épinglés (`statements.tsx`), grille CERCLE/ROUGE (`solution.tsx`), chiffres (`impact.tsx`),
  Écouter / Vérifier / Alerter (`steps.tsx`).
