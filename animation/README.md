# Cercle Rouge — film de présentation

Animation de pitch (1920×1080, 2 min 30), conçue selon la méthode des prompts
« Shape morphing through UI states » / « Photo print app launch film » de Prompt Motion :
un seul fichier HTML, chaque image est une fonction pure du temps (`seek(t)`),
ressorts analytiques, transitions par morphing (aucun fondu).

- `index.html` — l'animation (ouvrir dans Chrome pour la voir en boucle, `?t=42` pour figer un instant)
- `render.js` — rendu MP4 avec Playwright + ffmpeg : `node render.js sortie.mp4 30 4`
- `soundtrack.py` — bande-son originale synthétisée (numpy) : `python soundtrack.py son.wav`
- `preview.js` — captures de contrôle : `node preview.js dossier 12.5 40 ...`

Assemblage : `ffmpeg -i video.mp4 -i son.wav -c:v copy -c:a aac -b:a 192k -shortest final.mp4`
