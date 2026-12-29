# Neue handgeschriebenes Rezept digitalisieren

Arbeite die bereitgestellten Fotos des handgeschriebenen Rezepts sorgfältig durch.

## Regeln
- Erfinde niemals Zutaten, Mengen, Einheiten oder Arbeitsschritte.
- Markiere unleserliche Stellen als `[UNLESERLICH - PRÜFUNG NÖTIG]`.
- Bewahre die originale Bedeutung und den persönlichen Stil.
- Erstelle deutsche und slowakische Übersetzungen als separate Dateien.
- Niemals eine unbestätigte KI-Transkription veröffentlichen.
- Verwende keine Nachnamen oder Kontaktdaten.
- Behalte die Original-Handschrift unter `content/recipes/<id>/original.jpg`.

## Dateien
1. `content/recipes/<id>/recipe.yml`
2. `content/recipes/<id>/de.md`
3. `content/recipes/<id>/sk.md`
4. Optional optimiertes Bild unter `original.webp`

## Verifikation
- Stable, eindeutige ID wählen.
- Sammlung und Contributors prüfen.
- Übersetzungen inhaltlich mit der Person abgleichen.
- `npm run generate:content`, `npm run typecheck` und `npm run build` ausführen.
