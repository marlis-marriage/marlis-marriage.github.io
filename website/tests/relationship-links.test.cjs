const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'build');
const content = require('../src/data/generated-content.json');
const base = (process.env.DOCS_BASE_URL || '/').replace(/\/$/, '');
const hasDemo = content.recipes.some((recipe) => recipe.id === 'demo-apple-cake')
  && content.contributors.some((contributor) => contributor.id === 'demo-guest');

for (const [locale, prefix, label, title] of [
  ['de', '', 'Beigesteuert von', 'Demo-Apfelkuchen'],
  ['sk', '/sk', 'Prispel/a', 'Ukážkový jablkový koláč'],
]) {
  test(`${locale}: recipe and contributor link to one another`, {skip: !hasDemo}, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const recipe = fs.readFileSync(path.join(root, localeDir, 'rezepte', 'demo-apple-cake', 'index.html'), 'utf8');
    const guest = fs.readFileSync(path.join(root, localeDir, 'gaeste', 'demo-guest', 'index.html'), 'utf8');
    assert.ok(recipe.includes(label));
    assert.ok(recipe.includes(`href=${base}${prefix}/gaeste/demo-guest>Demo-Gast</a>`));
    assert.ok(guest.includes(`href=${base}${prefix}/rezepte/demo-apple-cake>${title}</a>`));
  });

  test(`${locale}: contributor without recipes displays an empty state`, {
    skip: !content.contributors.some((contributor) => contributor.id === 'grace')
      || content.recipes.some((recipe) => recipe.contributors?.some((item) => item.id === 'grace')),
  }, () => {
    const localeDir = locale === 'sk' ? 'sk' : '';
    const guest = fs.readFileSync(path.join(root, localeDir, 'gaeste', 'grace', 'index.html'), 'utf8');
    assert.ok(guest.includes(locale === 'sk' ? 'Zatiaľ žiadne recepty.' : 'Noch keine Rezepte.'));
  });
}
