# GSTFT - Personal Wedding & Family Memory Cookbook

This is a static, bilingual (German/Slovak) Docusaurus website for family memories, wedding recipes, guest drawings, stories, and pets.

## Important

All data under `content/` is the source of truth. Demo entries are fictional and clearly labeled. Replace or remove them before publishing authentic memories.

## Private assets

The folder `.DO_NO_SHARE_CONTENT/` is ignored by Git and must never contain a file that is directly referenced by the website. In particular, private photos in this folder must not be copied into `website/static/` or `content/`. The song may be reviewed and copied separately to `website/static/media/story.mpeg` when it is ready to publish.

## Requirements

- Node.js 20 or newer
- npm

## Local development

```powers
cd website
npm install
npm start
```

The development server serves one locale at a time: German by default, or
Slovak with `npm start -- --locale sk`. Switching between locales requires the
production preview below. Stop the development server before building: both
commands use the same generated files, so building while it is running can
leave it serving the wrong locale. Restart the development server after a build.

## Validate and build

```powers
cd website
npm run generate:content
npm run typecheck
npm run build
npm test
npm run test:links
npm run serve
```

The production preview serves both locales and supports testing the language
switcher. Stop any other server using port 3000 before running `npm run serve`.

## Content

- Collections: `content/collections/*.yml`
- Contributors: `content/contributors/<id>/contributor.yml`
- Recipes: `content/recipes/<id>/recipe.yml`, `de.md`, `sk.md`
- Story and song: `content/story/`

## Add a recipe

1. Photograph the original handwritten recipe.
2. Add `recipe.yml`, `de.md`, `sk.md`, and the original image to a new content folder.
3. Set a unique ID and existing collection/contributor references.
4. Mark uncertain text for human review.
5. Run content validation, type checking, and the production build.
6. Commit and push to `main`.

Use `.github/prompts/add-recipe.prompt.md` as the recipe digitization guide.

## Wedding poster and portraits

The private files in `.DO_NO_SHARE_CONTENT/` remain private. The gallery shows a
placeholder until a poster is explicitly approved for publication. To use an
approved, unchanged image, place it under `website/static/img/` and set `image`
in `content/gallery/wedding.yml` to its URL, for example
`/img/wedding-poster.jpg`. Any file placed in `website/static/` will be public.

Open `website/tools/poster-editor.html` locally in a browser. Select the local
poster and optionally load `website/src/data/generated-content.json` to select
a contributor. Draw a rectangle around one portrait, adjust its percentage
values if needed, and copy the YAML into that person's `contributor.yml`:

```yaml
portrait:
  x: 10
  y: 20
  width: 8
  height: 12
```

These are illustrative coordinates only; measure each real portrait. Do not
add coordinates to empty outlines. The editor runs locally and is not included
in the production website. Re-run content generation and the build after editing.
People and pets are listed together as guests and can both have poster portraits
and associated recipes.

For an approved handwritten recipe image, place the image under
`website/static/img/` and set `originalImage: /img/<filename>` in that recipe's
`recipe.yml`. The image and all other files in the static directory are public.

Add a `contributors` list to `recipe.yml` to connect a recipe with people or pets:

```yaml
contributors:
  - id: demo-guest
    relationship: contributed_by
```

Use `author`, `contributed_by`, or `memory_of` for the relationship. Recipe pages
and contributor cards link to each other automatically; no manual registration
in React is needed.

## GitHub Pages setup

1. Create the repository and push `main`.
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment** to **GitHub Actions**.
4. The workflow uses the repository owner and repository name automatically.
   An owner site named `<owner>.github.io` is deployed at `/`; other project
   repositories are deployed at `/<repository>/`.
5. Replace demo content and add the real assets before publishing.

The site uses English URL paths. Previously published German paths redirect to
their English equivalents in both locales, including recipe and guest pages.
The former family pages redirect to the guest list.
