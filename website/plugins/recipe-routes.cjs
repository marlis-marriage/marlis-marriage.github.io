const fs = require('node:fs/promises');
const path = require('node:path');

module.exports = function recipeRoutes(context) {
  const contentFile = path.join(context.siteDir, 'src', 'data', 'generated-content.json');

  return {
    name: 'recipe-routes',
    getPathsToWatch() {
      return [contentFile];
    },
    async loadContent() {
      const content = JSON.parse(await fs.readFile(contentFile, 'utf8'));
      return {
        recipes: content.recipes.map(({id}) => id),
        contributors: content.contributors.map(({id}) => id),
      };
    },
    async contentLoaded({content, actions}) {
      for (const id of content.recipes) {
        const recipe = await actions.createData(`recipe-${id}.json`, JSON.stringify({id}));
        actions.addRoute({
          path: `${context.baseUrl}recipes/${id}`,
          component: '@site/src/components/RecipePage.tsx',
          exact: true,
          modules: {routeRecipe: recipe},
        });
      }
      for (const id of content.contributors) {
        const contributor = await actions.createData(`contributor-${id}.json`, JSON.stringify({id}));
        actions.addRoute({
          path: `${context.baseUrl}guests/${id}`,
          component: '@site/src/components/ContributorPage.tsx',
          exact: true,
          modules: {routeContributor: contributor},
        });
      }
    },
  };
};
