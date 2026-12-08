"""Copie les vrais écrans de l'app (tests Robolectric VerreScreensTest) en WebP pour le site.

Usage : (cd android && ./gradlew :app:testDebugUnitTest --tests '*VerreScreensTest*') puis
        python3 web/site/scripts/screens.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / "android/app/build/verre"
OUT = Path(__file__).resolve().parents[1] / "src/assets/screens"
NAMES = [
    "VerreAccueilActif", "VerreEcoute", "VerreVerification", "VerreAlerte", "VerreSos", "VerreSosCompte",
    "VerreTrajet", "VerreProches", "VerreVeilleur", "VerreParler", "VerreJournal", "VerreHistorique",
    "VerreReglages", "VerreOnb1",
]

OUT.mkdir(parents=True, exist_ok=True)
for name in NAMES:
    Image.open(SRC / f"{name}.png").convert("RGB").save(OUT / f"{name}.webp", "WEBP", quality=90, method=6)
    print(name)
