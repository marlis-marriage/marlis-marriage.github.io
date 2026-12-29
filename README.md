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

## Validate and build

```powers
cd website
npm run generate:content
npm run typecheck
npm run build
npm run test:links
npm run serve
```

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
