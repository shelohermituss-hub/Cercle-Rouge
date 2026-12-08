// Vrais écrans de l'app, rendus par les tests Robolectric (android : VerreScreensTest, 390 × 844),
// convertis en WebP par web/site/scripts/screens.py.
const files = import.meta.glob<string>("../assets/screens/*.webp", { eager: true, import: "default" })

export function screen(name: string): string {
  const src = files[`../assets/screens/${name}.webp`]
  if (!src) throw new Error(`Écran manquant : ${name}`)
  return src
}
