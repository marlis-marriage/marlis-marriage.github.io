# Digitize a handwritten recipe

Carefully process the provided photographs of the handwritten recipe.

## Rules
- Never invent ingredients, quantities, units, or preparation steps.
- Mark unclear passages as `[UNCLEAR - REVIEW REQUIRED]`.
- Preserve the original meaning and personal style.
- Create German and Slovak versions in separate files.
- Never publish an AI transcription or translation without human review.
- Do not use surnames or contact information.
- Preserve the original handwritten image under `content/recipes/<id>/original.jpg`.
- Do not publish private images without explicit approval.

## Files
1. `content/recipes/<id>/recipe.yml`
2. `content/recipes/<id>/de.md`
3. `content/recipes/<id>/sk.md`
4. An optional optimized image, `original.webp`

## Verification
- Choose a stable, unique ID.
- Check collection and contributor references.
- Have the transcription and translation reviewed by a person.
- Run `npm run generate:content`, `npm run typecheck`, and `npm run build`.
